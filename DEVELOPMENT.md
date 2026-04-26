# Website Cloner - Development Guide

## Project Structure

```
website-cloner/
├── manifest.json          # Chrome extension configuration
├── popup.html            # UI for the extension popup
├── popup.css             # Styles for the popup
├── popup.js              # Popup UI logic
├── content.js            # Content script (runs on websites)
├── background.js         # Service worker (runs in background)
├── config.js             # Configuration constants
├── setup.ps1             # PowerShell setup script
├── setup.bat             # Batch setup script
├── README.md             # Full documentation
├── QUICKSTART.md         # Quick start guide
├── TROUBLESHOOTING.md    # Troubleshooting guide
├── libs/                 # External libraries
│   ├── jszip.min.js
│   └── filesaver.min.js
└── icons/               # Extension icons
    ├── icon16.png
    ├── icon48.png
    └── icon128.png
```

## Architecture Overview

```
Website User
    ↓
Chrome Extension Popup (popup.html/js/css)
    ↓
Content Script (content.js) ← → Background Svc Worker (background.js)
    ↓ (runs on current page)
Extracts: HTML, CSS, Images, Videos, Fonts, etc.
    ↓
Messages sent to popup
    ↓
JSZip (libraries/jszip.min.js)
    ↓
FileSaver (libraries/filesaver.min.js)
    ↓
Downloaded ZIP File
```

## File-by-File Guide

### manifest.json
- **Purpose**: Configuration for Chrome
- **What to modify**: Permissions, version, name, description
- **Example modification**:
```json
{
  "version": "1.1",  // Bump version for updates
  "permissions": ["activeTab", "downloads"]  // Add new permissions
}
```

### popup.html
- **Purpose**: User interface displayed in extension popup
- **Structure**: 
  - Extraction options (checkboxes)
  - Progress bar
  - Action buttons
  - Help section

- **To add a new extraction type**:
```html
<div class="option-group">
  <label class="checkbox-label">
    <input type="checkbox" id="extractNewType" checked>
    <span>New Type</span>
  </label>
  <small>Description here</small>
</div>
```

### popup.js
- **Purpose**: Handle user interactions in popup
- **Key functions**:
  - `getExtractionOptions()` - Read all checkboxes
  - `updateProgress()` - Update progress bar
  - `showStatus()` - Show messages

- **To add a new button action**:
```javascript
document.getElementById('newBtn').addEventListener('click', async () => {
  try {
    // Your code here
  } catch (error) {
    showStatus('Error: ' + error.message, 'error');
  }
});
```

### content.js
- **Purpose**: Run on websites to extract data
- **Key functions** (all start with `extract*`):
  - `extractTextWithStyles()` - Text with CSS
  - `extractColors()` - Color palette
  - `extractImages()` - Image metadata
  - `extractVideos()` - Video metadata
  - `extractFonts()` - Font declarations
  - `extractAnimations()` - CSS animations
  - `extractDOMStructure()` - HTML structure
  - `extract3DModels()` - 3D models

- **To add a new extraction function**:
```javascript
function extractMyData() {
  const data = [];
  document.querySelectorAll('.my-element').forEach(el => {
    data.push({
      value: el.textContent,
      attribute: el.getAttribute('data-value')
    });
  });
  return data;
}

// Add to extraction message handler:
if (options.myData) {
  extractedData.myData = extractMyData();
}
```

### background.js
- **Purpose**: Service worker for background tasks
- **Current uses**:
  - Store temporary data
  - Handle downloads
  - Listen for extension events

### config.js
- **Purpose**: Centralized configuration
- **Sections**:
  - `limits` - Data size limits
  - `defaults` - Default checkbox states
  - `text` - Text extraction settings
  - `colors` - Color extraction settings
  - Plus similar sections for images, fonts, etc.

- **To change defaults**:
```javascript
defaults: {
  extractImages: false,  // Unchecked by default
  extractVideos: true    // Checked by default
}
```

## Common Development Tasks

### Task 1: Add a New Extraction Type

**Steps**:
1. Add checkbox to `popup.html`:
```html
<input type="checkbox" id="extractCode" checked>
<span>Code</span>
```

2. Add to `getExtractionOptions()` in `popup.js`:
```javascript
code: document.getElementById('extractCode').checked,
```

3. Create extraction function in `content.js`:
```javascript
function extractCode() {
  const codeBlocks = [];
  document.querySelectorAll('code, pre').forEach(block => {
    codeBlocks.push({
      language: block.className,
      content: block.textContent
    });
  });
  return codeBlocks;
}
```

4. Add to message handler in `content.js`:
```javascript
if (options.code) {
  extractedData.code = extractCode();
}
```

5. Add to ZIP creation in `popup.js`:
```javascript
if (extractedData.code && extractedData.code.length > 0) {
  zip.folder('code').file('code.json', JSON.stringify(extractedData.code, null, 2));
}
```

### Task 2: Change Extraction Limits

Edit `config.js`:
```javascript
limits: {
  maxTextItems: 500,  // Increased from 200
  maxImages: 200,     // Increased from 100
}
```

Then update `content.js` to use config:
```javascript
// Add this at top of content.js
const CONFIG = {
  limits: { maxTextItems: 500 }  // Or import from config.js
};

// Use in extraction:
return textData.slice(0, CONFIG.limits.maxTextItems);
```

### Task 3: Add Custom Styling

Edit `popup.css` to add new styles:
```css
.new-class {
  background: linear-gradient(135deg, #667eea, #764ba2);
  padding: 15px;
  border-radius: 6px;
}
```

### Task 4: Improve Error Handling

Add try-catch to extraction functions:
```javascript
function extractMyData() {
  try {
    // Extraction code
  } catch (error) {
    console.error('Error extracting data:', error);
    return { error: error.message, data: [] };
  }
}
```

## Testing Your Changes

### Local Testing
1. Make changes to files
2. Go to `chrome://extensions/`
3. Find Website Cloner
4. Click refresh icon (🔄)
5. Test on a website

### Debug Console
Open DevTools while extension popup is open:
1. Right-click extension popup
2. Select "Inspect popup"
3. Check Console tab for errors

## Best Practices

### 1. Keep Functions Focused
Each extraction function should do one thing:
```javascript
// ✓ Good
function extractHeadings() { /* extract h1-h6 */ }
function extractParagraphs() { /* extract p */ }

// ✗ Bad
function extractEverything() { /* does too much */ }
```

### 2. Use Consistent Naming
- Extraction functions: `extract*` prefix
- Helper functions: descriptive names
- Config constants: UPPERCASE

### 3. Handle Large Results
Limit results to prevent memory issues:
```javascript
return results.slice(0, 100);  // Cap at 100 items
```

### 4. CORS-Safe Extraction
Don't assume resources can be downloaded:
```javascript
try {
  const data = await fetch(url);
  // Process data
} catch (error) {
  // Just capture metadata
  return { url, error: 'CORS blocked' };
}
```

### 5. Performance
For large sites, batch process:
```javascript
const results = [];
const batchSize = 100;

for (let i = 0; i < elements.length; i += batchSize) {
  const batch = elements.slice(i, i + batchSize);
  results.push(...processBatch(batch));
  
  // Allow UI to update
  await new Promise(r => setTimeout(r, 0));
}
```

## API Reference

### Message Passing

**From popup to content script:**
```javascript
chrome.tabs.sendMessage(tabId, {
  action: 'extractAssets',
  options: { text: true, colors: true }
}, (response) => {
  console.log(response.data);
});
```

**From content script to popup:**
```javascript
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'extractAssets') {
    // Do extraction
    sendResponse({
      success: true,
      data: extractedData
    });
  }
});
```

### Storage API
```javascript
// Save data
chrome.storage.local.set({ myData: value });

// Get data
chrome.storage.local.get(['myData'], (result) => {
  console.log(result.myData);
});

// Clear data
chrome.storage.local.clear();
```

## Debugging Tips

### Tip 1: Check Content Script Loading
```javascript
// In page console
console.log(document.querySelectorAll('*').length);
// If this works, content script is loaded
```

### Tip 2: Monitor Messages
```javascript
// In popup DevTools console
chrome.runtime.onMessage.addListener((msg, sender, reply) => {
  console.log('Message:', msg);
  reply({});
});
```

### Tip 3: DOM Inspection
```javascript
// In page console
// Find all text elements
document.querySelectorAll('.text-selector')
// Find computed styles
getComputedStyle(document.querySelector('h1'))
```

## Publishing Updates

When ready to release a new version:

1. **Update Version**:
```json
// manifest.json
"version": "1.1",  // Increment version
```

2. **Update Documentation**:
- Add changes to README.md
- Note breaking changes in QUICKSTART.md

3. **Test Thoroughly**:
- Test on multiple websites
- Run through troubleshooting guide

4. **Create Package**:
```powershell
# Zip the folder
Compress-Archive -Path website-cloner -DestinationPath website-cloner-v1.1.zip
```

## Future Enhancement Ideas

### Phase 2 Features:
- ☐ Export to Figma design file
- ☐ Download actual image files (not just metadata)
- ☐ Export to CSS file
- ☐ Browser history integration
- ☐ Compare two websites' color schemes

### Phase 3 Features:
- ☐ Right-click menu options
- ☐ Keyboard shortcuts
- ☐ Cloud storage integration
- ☐ Collaborative asset sharing
- ☐ AI-powered design analysis

## Resources

- [Chrome Extension Documentation](https://developer.chrome.com/docs/extensions/)
- [Message Passing API](https://developer.chrome.com/docs/extensions/mv3/messaging/)
- [Storage API](https://developer.chrome.com/docs/extensions/reference/storage/)
- [JSZip Documentation](https://stuk.github.io/jszip/)
- [FileSaver.js GitHub](https://github.com/eligrey/FileSaver.js/)

---

**Happy Coding!** 🚀

For questions or issues, refer to:
- README.md - Full documentation
- TROUBLESHOOTING.md - Problem solving
- QUICKSTART.md - User guide

