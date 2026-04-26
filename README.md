# Website Cloner Chrome Extension - Setup Guide

## Installation Steps

### 1. **Download Required Libraries**

This extension requires two external libraries. You can get them by:

#### Option A: Download from CDN (Recommended for quick setup)

Run this PowerShell command in the `libs` folder:

```powershell
# Download JSZip
Invoke-WebRequest -Uri "https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js" -OutFile "jszip.min.js"

# Download FileSaver
Invoke-WebRequest -Uri "https://cdnjs.cloudflare.com/ajax/libs/FileSaver.js/2.0.5/FileSaver.min.js" -OutFile "filesaver.min.js"
```

#### Option B: Manual Download

- Download JSZip from: https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js
- Download FileSaver from: https://cdnjs.cloudflare.com/ajax/libs/FileSaver.js/2.0.5/FileSaver.min.js
- Place both files in the `libs` folder

### 2. **Create Icons (Optional)**

You can use any PNG images as icons. Required sizes:
- 16x16 pixels: `icon16.png`
- 48x48 pixels: `icon48.png`
- 128x128 pixels: `icon128.png`

Place these in the `icons` folder. If not present, the extension will still work but won't have custom icons.

### 3. **Load in Chrome**

1. Open Chrome and go to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top-right corner)
3. Click "Load unpacked"
4. Select the `website-cloner` folder
5. The extension is now installed and ready to use!

## File Structure

```
website-cloner/
├── manifest.json           # Extension configuration
├── popup.html             # Extension popup UI
├── popup.css              # Popup styling
├── popup.js               # Popup script handling
├── content.js             # Content script for asset extraction
├── background.js          # Service worker
├── README.md              # This file
├── libs/
│   ├── jszip.min.js       # ZIP file creation library
│   └── filesaver.min.js   # File download library
└── icons/
    ├── icon16.png
    ├── icon48.png
    └── icon128.png
```

## Features

### Text & Styling
- Extracts all text content from the page
- Captures computed CSS properties (font, color, size, etc.)
- Stores structured data for reconstruction

### Colors
- Extracts all hex and RGB color codes
- Identifies colors from stylesheets and inline styles
- Creates a complete color palette

### Fonts
- Detects system and web fonts
- Captures @font-face declarations
- Saves font properties (weight, style, variants)

### Images
- Downloads image metadata and URLs
- Captures alt text and dimensions
- Identifies background images

### Videos
- Extracts video sources and metadata
- Captures video properties (resolution, autoplay, loop, etc.)
- Identifies embedded videos

### Animations
- Extracts @keyframes animations
- Captures CSS transitions
- Stores animation timing and properties

### HTML Structure
- Saves complete DOM structure
- Removes scripts and inline styles for safety
- Limited to 500KB to prevent memory issues

### 3D Models
- Detects Three.js, Babylon.js libraries
- Identifies WebGL canvases
- Finds glTF model references

## Usage

1. Navigate to any website
2. Click the Website Cloner extension icon
3. Select which assets you want to extract
4. Click "Extract Assets"
5. View the extracted data or download as ZIP
6. The ZIP contains organized folders for each asset type

## Troubleshooting

### "Oops! Can't reach this page" Error
- The content script may not have loaded properly
- Refresh the page and try again

### Cross-Origin Resource Blocking
- Some resources may be blocked due to CORS policies
- This is a browser security feature and cannot be bypassed
- The extension captures metadata even when the resource is blocked

### Large Files Causing Slowness
- The extraction limits results to prevent memory issues
- Text: 200 items
- Images: 100 items
- Animations: 50 items

### Extension Not Appearing
- Make sure Developer Mode is enabled in `chrome://extensions/`
- The extension should appear after loading the unpacked folder

## Limitations

1. **CORS Restrictions**: Cannot download resources from different origins
2. **Encrypted Content**: Protected or encrypted content cannot be extracted
3. **Dynamic Content**: JavaScript-loaded content may not be captured
4. **Large Websites**: Performance may degrade on very large or complex sites
5. **Browser Storage**: Temporary data is deleted when the extension is unloaded

## Advanced Usage

### Accessing Browser Storage
The extension uses Chrome's local storage for caching. Access via:
```javascript
chrome.storage.local.get((items) => {
    console.log(items);
});
```

### Custom Configuration
Modify `popup.html` to add or remove extraction options as needed.

### API Endpoints
The extension communices via Chrome's message passing API:
- `content.js` - Runs on webpages
- `background.js` - Service worker
- `popup.js` - UI handler

## Security Considerations

- This extension only reads visible page content
- No data is sent to external servers
- All processing happens locally in your browser
- The ZIP file is created locally and downloaded to your computer

## License & Credits

This extension uses:
- **JSZip** - For ZIP file creation
- **FileSaver.js** - For file downloads
- **Chrome Extension APIs** - For browser integration

---

**Version**: 1.0  
**Last Updated**: April 2026  
**Compatibility**: Chrome 90+

