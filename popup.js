// State management
let extractedData = null;

// Get all extraction options
const getExtractionOptions = () => ({
    text: document.getElementById('extractText').checked,
    colors: document.getElementById('extractColors').checked,
    images: document.getElementById('extractImages').checked,
    videos: document.getElementById('extractVideos').checked,
    fonts: document.getElementById('extractFonts').checked,
    animations: document.getElementById('extractAnimations').checked,
    dom: document.getElementById('extractDOM').checked,
    models3d: document.getElementById('extract3D').checked
});

// Show status message
const showStatus = (message, type = 'info') => {
    const statusEl = document.getElementById('statusMessage');
    statusEl.textContent = message;
    statusEl.className = `status-message ${type}`;

    if (type !== 'error') {
        setTimeout(() => {
            statusEl.className = 'status-message';
        }, 5000);
    }
};

// Update progress
const updateProgress = (percent, text) => {
    document.getElementById('progressFill').style.width = percent + '%';
    if (text) {
        document.getElementById('progressText').textContent = text;
    }
};

// Extract button handler
document.getElementById('extractBtn').addEventListener('click', async () => {
    const extractBtn = document.getElementById('extractBtn');
    const progressSection = document.getElementById('progressSection');

    extractBtn.disabled = true;
    progressSection.style.display = 'block';
    updateProgress(0, 'Starting extraction...');

    try {
        const options = getExtractionOptions();

        // Get current tab
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

        // Send message to content script
        chrome.tabs.sendMessage(tab.id, {
            action: 'extractAssets',
            options: options
        }, (response) => {
            if (chrome.runtime.lastError) {
                showStatus('Error: ' + chrome.runtime.lastError.message, 'error');
                extractBtn.disabled = false;
                progressSection.style.display = 'none';
                return;
            }

            if (response && response.success) {
                extractedData = response.data;
                updateProgress(100, 'Extraction complete!');
                showStatus('✓ Assets extracted successfully', 'success');

                // Show view and download buttons
                document.getElementById('viewDataBtn').style.display = 'flex';
                document.getElementById('downloadBtn').style.display = 'flex';

                setTimeout(() => {
                    progressSection.style.display = 'none';
                    extractBtn.disabled = false;
                }, 1500);
            } else {
                showStatus('Error: ' + (response?.error || 'Unknown error'), 'error');
                extractBtn.disabled = false;
                progressSection.style.display = 'none';
            }
        });

    } catch (error) {
        showStatus('Error: ' + error.message, 'error');
        extractBtn.disabled = false;
        progressSection.style.display = 'none';
    }
});

// View data button
document.getElementById('viewDataBtn').addEventListener('click', () => {
    if (extractedData) {
        const dataStr = JSON.stringify(extractedData, null, 2);
        const newWindow = window.open();
        newWindow.document.write(`
            <html>
            <head>
                <title>Extracted Data</title>
                <style>
                    body {
                        font-family: 'Courier New', monospace;
                        padding: 20px;
                        background: #1e1e1e;
                        color: #d4d4d4;
                    }
                    pre {
                        background: #252526;
                        padding: 15px;
                        border-radius: 5px;
                        overflow: auto;
                        max-height: 80vh;
                    }
                </style>
            </head>
            <body>
                <h1>Extracted Website Data</h1>
                <pre>${escapeHtml(dataStr)}</pre>
            </body>
            </html>
        `);
    }
});

// Helper function to escape HTML
const escapeHtml = (text) => {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
};

// Download button
document.getElementById('downloadBtn').addEventListener('click', async () => {
    if (!extractedData) return;

    document.getElementById('downloadBtn').disabled = true;
    showStatus('Creating ZIP file...', 'info');

    try {
        // Create ZIP file
        const zip = new JSZip();

        // Add assets.json
        zip.file('assets.json', JSON.stringify(extractedData, null, 2));

        // Add text data
        if (extractedData.text && extractedData.text.length > 0) {
            zip.folder('text').file('content.json', JSON.stringify(extractedData.text, null, 2));
        }

        // Add colors
        if (extractedData.colors && extractedData.colors.length > 0) {
            zip.folder('colors').file('palette.json', JSON.stringify(extractedData.colors, null, 2));
        }

        // Add fonts
        if (extractedData.fonts && extractedData.fonts.length > 0) {
            zip.folder('fonts').file('fonts.json', JSON.stringify(extractedData.fonts, null, 2));
        }

        // Add animations
        if (extractedData.animations && extractedData.animations.length > 0) {
            zip.folder('animations').file('animations.json', JSON.stringify(extractedData.animations, null, 2));
        }

        // Add image metadata
        if (extractedData.images && extractedData.images.length > 0) {
            zip.folder('images').file('metadata.json', JSON.stringify(extractedData.images, null, 2));
        }

        // Add video metadata
        if (extractedData.videos && extractedData.videos.length > 0) {
            zip.folder('videos').file('metadata.json', JSON.stringify(extractedData.videos, null, 2));
        }

        // Add DOM structure
        if (extractedData.dom) {
            zip.file('dom/structure.html', extractedData.dom);
        }

        // Add 3D models info
        if (extractedData.models3d && extractedData.models3d.length > 0) {
            zip.folder('models3d').file('metadata.json', JSON.stringify(extractedData.models3d, null, 2));
        }

        // Generate ZIP
        const blob = await zip.generateAsync({ type: 'blob' });

        // Create download link
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `website-clone-${new Date().getTime()}.zip`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);

        showStatus('✓ ZIP file downloaded successfully', 'success');

    } catch (error) {
        showStatus('Error: ' + error.message, 'error');
    }

    document.getElementById('downloadBtn').disabled = false;
});

