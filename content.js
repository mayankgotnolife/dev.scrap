// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'extractAssets') {
        const options = request.options;

        try {
            const extractedData = {};

            // Extract text and styling
            if (options.text) {
                extractedData.text = extractTextWithStyles();
            }

            // Extract colors
            if (options.colors) {
                extractedData.colors = extractColors();
            }

            // Extract fonts
            if (options.fonts) {
                extractedData.fonts = extractFonts();
            }

            // Extract images
            if (options.images) {
                extractedData.images = extractImages();
            }

            // Extract videos
            if (options.videos) {
                extractedData.videos = extractVideos();
            }

            // Extract animations
            if (options.animations) {
                extractedData.animations = extractAnimations();
            }

            // Extract DOM structure
            if (options.dom) {
                extractedData.dom = extractDOMStructure();
            }

            // Extract 3D models
            if (options.models3d) {
                extractedData.models3d = extract3DModels();
            }

            // Add metadata
            extractedData.metadata = {
                url: window.location.href,
                title: document.title,
                timestamp: new Date().toISOString(),
                domain: window.location.hostname,
                protocol: window.location.protocol
            };

            sendResponse({
                success: true,
                data: extractedData
            });

        } catch (error) {
            sendResponse({
                success: false,
                error: error.message
            });
        }
    }
});

// Extract text with styling
function extractTextWithStyles() {
    const textData = [];
    const walker = document.createTreeWalker(
        document.body,
        NodeFilter.SHOW_TEXT,
        null,
        false
    );

    let node;
    const addedTexts = new Set();

    while (node = walker.nextNode()) {
        const text = node.textContent.trim();
        if (text.length > 0 && text.length < 500 && !addedTexts.has(text)) {
            const parent = node.parentElement;
            const styles = window.getComputedStyle(parent);

            textData.push({
                text: text,
                tag: parent.tagName.toLowerCase(),
                id: parent.id || '',
                class: parent.className || '',
                styles: {
                    fontFamily: styles.fontFamily,
                    fontSize: styles.fontSize,
                    fontWeight: styles.fontWeight,
                    color: styles.color,
                    backgroundColor: styles.backgroundColor,
                    textAlign: styles.textAlign,
                    lineHeight: styles.lineHeight,
                    letterSpacing: styles.letterSpacing
                }
            });

            addedTexts.add(text);
        }
    }

    return textData.slice(0, 200); // Limit to 200 items
}

// Extract color palette
function extractColors() {
    const colors = new Set();
    const colorRegex = /#[0-9a-fA-F]{3,8}|rgba?\s*\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*(?:,\s*[\d.]+\s*)?\)|hsl\(/gi;

    // Extract from stylesheets
    try {
        for (let sheet of document.styleSheets) {
            try {
                const rules = sheet.cssRules || sheet.rules;
                for (let rule of rules) {
                    if (rule.cssText) {
                        const matches = rule.cssText.match(colorRegex);
                        if (matches) {
                            matches.forEach(color => colors.add(color.trim()));
                        }
                    }
                }
            } catch (e) {
                // Handle CORS issues
            }
        }
    } catch (e) {
        // Handle errors
    }

    // Extract from inline styles
    document.querySelectorAll('[style]').forEach(el => {
        const matches = el.getAttribute('style').match(colorRegex);
        if (matches) {
            matches.forEach(color => colors.add(color.trim()));
        }
    });

    // Convert to array and remove duplicates
    return Array.from(colors).filter((color, index, arr) => arr.indexOf(color) === index);
}

// Extract fonts
function extractFonts() {
    const fonts = [];
    const fontRegex = /font-family\s*:\s*([^;,}]+)/gi;
    const seenFonts = new Set();

    try {
        for (let sheet of document.styleSheets) {
            try {
                const rules = sheet.cssRules || sheet.rules;
                for (let rule of rules) {
                    if (rule.cssText) {
                        const matches = rule.cssText.match(fontRegex);
                        if (matches) {
                            matches.forEach(fontStr => {
                                const fontFamily = fontStr.replace(/font-family\s*:\s*/i, '').trim().replace(/['"]/g, '');
                                if (!seenFonts.has(fontFamily)) {
                                    seenFonts.add(fontFamily);

                                    // Check if it's a @font-face rule
                                    if (rule.style && rule.style.fontFamily) {
                                        fonts.push({
                                            family: fontFamily,
                                            src: rule.style.src || 'web font',
                                            type: 'web-font',
                                            weight: rule.style.fontWeight || 'normal',
                                            style: rule.style.fontStyle || 'normal'
                                        });
                                    } else {
                                        fonts.push({
                                            family: fontFamily,
                                            type: 'system-font'
                                        });
                                    }
                                }
                            });
                        }
                    }

                    // Check for @font-face rules
                    if (rule.type === 5 || rule.type === CSSRule.FONT_FACE_RULE) {
                        if (rule.style.fontFamily) {
                            const family = rule.style.fontFamily.replace(/['"]/g, '');
                            if (!seenFonts.has(family)) {
                                seenFonts.add(family);
                                fonts.push({
                                    family: family,
                                    src: rule.style.src || '',
                                    type: '@font-face',
                                    weight: rule.style.fontWeight || 'normal',
                                    style: rule.style.fontStyle || 'normal'
                                });
                            }
                        }
                    }
                }
            } catch (e) {
                // CORS errors
            }
        }
    } catch (e) {
        // Handle errors
    }

    return fonts;
}

// Extract images
function extractImages() {
    const images = [];
    const seenUrls = new Set();

    // Get img elements
    document.querySelectorAll('img').forEach(img => {
        if (img.src && !seenUrls.has(img.src)) {
            seenUrls.add(img.src);
            images.push({
                src: img.src,
                alt: img.alt || 'No alt text',
                title: img.title || '',
                width: img.naturalWidth || img.width,
                height: img.naturalHeight || img.height,
                className: img.className || ''
            });
        }
    });

    // Get background images from CSS
    document.querySelectorAll('[style*="background"]').forEach(el => {
        const bgImage = window.getComputedStyle(el).backgroundImage;
        const match = bgImage.match(/url\(["']?([^"']+)["']?\)/);
        if (match && match[1] && !seenUrls.has(match[1])) {
            seenUrls.add(match[1]);
            images.push({
                src: match[1],
                type: 'background-image',
                element: el.tagName.toLowerCase()
            });
        }
    });

    return images.slice(0, 100); // Limit to 100 images
}

// Extract videos
function extractVideos() {
    const videos = [];

    document.querySelectorAll('video').forEach(video => {
        const sources = [];
        video.querySelectorAll('source').forEach(source => {
            sources.push({
                src: source.src,
                type: source.type || 'video/mp4'
            });
        });

        videos.push({
            src: video.src || (sources.length > 0 ? sources[0].src : ''),
            sources: sources,
            width: video.videoWidth || video.width,
            height: video.videoHeight || video.height,
            poster: video.poster || '',
            controls: video.controls,
            autoplay: video.autoplay,
            loop: video.loop,
            muted: video.muted
        });
    });

    return videos;
}

// Extract animations
function extractAnimations() {
    const animations = [];
    const seenAnimations = new Set();

    try {
        for (let sheet of document.styleSheets) {
            try {
                const rules = sheet.cssRules || sheet.rules;
                for (let rule of rules) {
                    // @keyframes rules
                    if (rule.type === 7 || rule.type === CSSRule.KEYFRAMES_RULE) {
                        const name = rule.name;
                        if (!seenAnimations.has(name)) {
                            seenAnimations.add(name);
                            animations.push({
                                type: '@keyframes',
                                name: name,
                                cssText: rule.cssText
                            });
                        }
                    }
                }
            } catch (e) {
                // CORS errors
            }
        }
    } catch (e) {
        // Handle errors
    }

    // Extract animation properties from elements
    document.querySelectorAll('[style*="animation"], [style*="transition"]').forEach(el => {
        const style = window.getComputedStyle(el);
        if (style.animation || style.transition) {
            animations.push({
                element: el.tagName.toLowerCase(),
                animation: style.animation || '',
                transition: style.transition || '',
                cssText: el.getAttribute('style') || ''
            });
        }
    });

    return animations.slice(0, 50); // Limit to 50 animations
}

// Extract DOM structure
function extractDOMStructure() {
    const clone = document.documentElement.cloneNode(true);

    // Remove scripts and styles
    clone.querySelectorAll('script, style, link').forEach(el => el.remove());

    return clone.outerHTML.substring(0, 500000); // Limit to 500KB
}

// Extract 3D models
function extract3DModels() {
    const models = [];

    // Check for Three.js
    if (window.THREE) {
        models.push({
            library: 'Three.js',
            detected: true,
            url: 'https://threejs.org/'
        });
    }

    // Check for Babylon.js
    if (window.BABYLON) {
        models.push({
            library: 'Babylon.js',
            detected: true,
            url: 'https://www.babylonjs.com/'
        });
    }

    // Check for glTF models in script tags
    document.querySelectorAll('script[type*="glb"], script[type*="gltf"]').forEach((script, index) => {
        models.push({
            type: script.type,
            source: 'inline-script',
            index: index,
            size: script.textContent.length
        });
    });

    // Check for canvas elements with WebGL context
    document.querySelectorAll('canvas').forEach((canvas, index) => {
        const ctx = canvas.getContext('webgl') || canvas.getContext('webgl2');
        if (ctx) {
            models.push({
                type: 'WebGL Canvas',
                width: canvas.width,
                height: canvas.height,
                index: index,
                id: canvas.id || ''
            });
        }
    });

    return models;
}

