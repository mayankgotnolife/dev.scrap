// Configuration file for Website Cloner Extension
// You can customize these settings to adjust the extraction behavior

const CONFIG = {
  // Extraction limits to prevent memory issues
  limits: {
    maxTextItems: 200,           // Maximum text elements to extract
    maxImages: 100,              // Maximum images to extract
    maxAnimations: 50,           // Maximum animations to extract
    maxDOMSize: 500 * 1024,      // Maximum DOM size in bytes (500KB)
    maxColorEntries: 1000        // Maximum color entries
  },

  // Extraction options defaults
  defaults: {
    extractText: true,
    extractColors: true,
    extractImages: true,
    extractVideos: false,        // Disabled by default as videos can be large
    extractFonts: true,
    extractAnimations: true,
    extractDOM: false,           // Disabled by default to reduce ZIP size
    extract3D: false             // Disabled by default as detection is experimental
  },

  // Text extraction settings
  text: {
    minTextLength: 1,            // Minimum characters to capture
    maxTextLength: 500,          // Maximum characters per text element
    captureComputedStyles: true,  // Capture all computed CSS properties
    captureClasses: true,        // Capture CSS class names
    captureIds: true             // Capture element IDs
  },

  // Color extraction settings
  colors: {
    formats: ['hex', 'rgb', 'rgba', 'hsl', 'hsla'],  // Color formats to extract
    deduplicateColors: true,     // Remove duplicate colors
    normalizeColors: false       // Normalize colors to a standard format
  },

  // Image extraction settings
  images: {
    captureBackgroundImages: true,  // Include CSS background images
    captureInlineImages: true,      // Include img tags
    captureSVG: true,               // Include SVG elements
    captureDataURLs: false          // Include data: URLs (can be large)
  },

  // Video extraction settings
  videos: {
    captureMetadata: true,      // Capture video properties
    captureSourceInfo: true,    // Capture video source information
    maxVideoMetadataSize: 100 * 1024  // Maximum metadata size per video
  },

  // Font extraction settings
  fonts: {
    captureSystemFonts: true,   // Include system fonts
    captureWebFonts: true,      // Include @font-face fonts
    captureFontVariants: true   // Include font weight/style variants
  },

  // Animation extraction settings
  animations: {
    captureKeyframes: true,     // Extract @keyframes
    captureTransitions: true,   // Extract CSS transitions
    captureTransforms: true     // Extract CSS transforms
  },

  // Performance settings
  performance: {
    useWebWorkers: false,       // Use Web Workers for processing (not supported in extensions)
    batchProcessing: true,      // Process elements in batches
    batchSize: 100              // Process 100 elements at a time
  },

  // ZIP compression settings
  zip: {
    compressionLevel: 6,        // 1-9, higher = smaller but slower
    createFolders: true,        // Organize into folders
    includeMetadata: true       // Include metadata.json with extraction info
  },

  // Logging settings
  logging: {
    enabled: false,             // Enable console logging
    verbose: false,             // Verbose logging output
    captureErrors: true         // Log errors to console
  },

  // Advanced settings
  advanced: {
    ignoreCORSErrors: true,     // Continue extraction if CORS blocks resources
    useProxy: false,            // Attempt to use CORS proxy (experimental)
    sanitizeHTML: true,         // Remove potentially unsafe HTML
    timeout: 30000              // Extraction timeout in milliseconds
  }
};

// Export for use in content.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CONFIG;
}

