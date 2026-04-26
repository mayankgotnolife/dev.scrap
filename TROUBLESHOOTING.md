# Website Cloner Extension - Troubleshooting Guide

## Common Issues & Solutions

### ❌ Extension Icon Not Showing

**Problem**: I installed the extension but I don't see the icon in the toolbar.

**Solutions**:
1. **Pin the Extension**
   - Click the puzzle icon (🧩) in Chrome toolbar
   - Find "Website Cloner" and click the pin icon
   - Now it should appear in your toolbar

2. **Check Installation**
   - Go to `chrome://extensions/`
   - Look for "Website Cloner"
   - Make sure it's enabled (toggle should be blue)

3. **Refresh Chrome**
   - Close Chrome completely
   - Reopen Chrome
   - Try again

---

### ❌ "Oops! Can't reach this page" Error

**Problem**: Content script is not loading on websites.

**Solutions**:
1. **Reload the Page**
   - Press `F5` or `Ctrl+R` to refresh
   - Wait for the page to fully load
   - Try the extension again

2. **Check the URL**
   - Some sites like `chrome://` or system pages don't support extensions
   - Try on a regular website like google.com or github.com

3. **Reinstall Extension**
   ```
   1. Go to chrome://extensions/
   2. Find Website Cloner and click "Remove"
   3. Load unpacked again
   4. Try on a website
   ```

---

### ❌ "Manifest version must be..."

**Problem**: Error during installation about manifest version.

**Solution**:
- This extension requires **Chrome 90 or newer**
- Check your Chrome version: ⋮ → Help → About Google Chrome
- If outdated, Chrome will auto-update
- If not, manually download the latest version

---

### ⏳ Extraction is Very Slow or Stuck

**Problem**: The "Extracting assets..." bar seems frozen or takes forever.

**Solutions**:
1. **Large Website - Simplify Options**
   - Disable "Images" (usually the bottleneck)
   - Disable "HTML Structure"
   - Try again with just Text, Colors, and Fonts

2. **Too Much Content**
   - The site might have 10,000+ text elements
   - This can take 30+ seconds
   - Wait for completion (it's working!)

3. **Complex Site - Try Another**
   - Very complex sites with lots of JavaScript may struggle
   - Try a simpler website first
   - See if it works there

4. **Extension Issue**
   - Close the popup
   - Refresh the webpage
   - Try extraction again

---

### ❌ Extension Crashed or Stopped Working

**Problem**: The extension was working, now it's not.

**Solutions**:
1. **Restart the Extension**
   ```
   1. Go to chrome://extensions/
   2. Find Website Cloner
   3. Click the refresh icon (🔄)
   4. Try again
   ```

2. **Check for Updates**
   - Go to chrome://extensions/
   - Enable updates: ⋮ → Update extensions

3. **Full Reinstall**
   ```
   1. Go to chrome://extensions/
   2. Remove Website Cloner (click "Remove")
   3. Navigate to the folder
   4. Drag the folder into chrome://extensions/
   5. Try again
   ```

---

### ❌ "No libraries loaded" / Buttons Don't Work

**Problem**: You click "Extract" but nothing happens or error about missing files.

**Solutions**:
1. **Download Libraries**
   ```powershell
   # PowerShell
   cd "path/to/website-cloner"
   .\setup.ps1
   ```
   Or:
   ```cmd
   # Command Prompt
   setup.bat
   ```

2. **Manual Download**
   - Download JSZip: https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js
   - Download FileSaver: https://cdnjs.cloudflare.com/ajax/libs/FileSaver.js/2.0.5/FileSaver.min.js
   - Place in `libs/` folder
   - Refresh Chrome extension

3. **Verify Files**
   - Check that these files exist:
     - `libs/jszip.min.js`
     - `libs/filesaver.min.js`
   - If not, run setup script

---

### ❌ ZIP Download Doesn't Work

**Problem**: I click "Download ZIP" but nothing happens or file doesn't appear.

**Solutions**:
1. **Check Downloads Folder**
   ```
   Windows: C:\Users\[YourName]\Downloads
   Mac: ~/Downloads
   Linux: ~/Downloads
   ```
   - File is named: `website-clone-[timestamp].zip`
   - If it's there but browser blocked it, see below

2. **Browser Blocked Download**
   - Chrome may block large files
   - Check Chrome download settings: Settings → Downloads
   - Allow larger files to download

3. **Try Smaller Extraction**
   - Large extractions can fail
   - Uncheck "Images" and "HTML Structure"
   - Try downloading with less data

4. **Disk Space**
   - Make sure you have free space on disk
   - Large images can use lots of space
   - Check: `Disk usage: C:\` (Windows)

---

### ❌ CORS Error / "Cross-origin request blocked"

**Problem**: Error about "cross-origin" or missing resources.

**Explanation**:
This is **normal and expected** behavior. Browsers block downloading resources from different domains for security.

**Solution**:
- The extension **captures metadata** even when resources are blocked
- You'll get data in JSON files even if images don't fully download
- This is a security feature, not a bug
- **Workaround**: Use browser developer tools (F12) to manually download resources

---

### ❌ "View Data" Window Shows Nothing

**Problem**: Click "View Data" but the window is blank or shows errors.

**Solutions**:
1. **Complete Extraction First**
   - Make sure extraction finished (progress bar at 100%)
   - Wait a second after bar completes

2. **Try Small Extraction**
   - Disable "HTML Structure" (can be too large)
   - Disable "Images"
   - Try with just Colors and Fonts

3. **Use Direct Method**
   - Don't use "View Data"
   - Instead: Download ZIP → Open `assets.json` in VS Code or Notepad++

---

### ❌ ZIP File is Huge

**Problem**: The ZIP file is 100+ MB, too large to manage.

**Solutions**:
1. **Disable Large Extractions**
   - Uncheck ☐ Images
   - Uncheck ☐ HTML Structure
   - Usually these are 80% of the size

2. **Better ZIP Settings**
   - Edit `config.js` if needed
   - Increase `zip.compressionLevel` to 9

3. **Extract in Batches**
   - Run extraction multiple times
   - Get text/colors in one ZIP
   - Get images in another

---

### ❌ "View Data" Shows Incomplete Results

**Problem**: The JSON viewer doesn't show all extracted data.

**Solutions**:
1. **Use External Viewer**
   - Download ZIP
   - Open `assets.json` in VS Code
   - Proper JSON viewer shows everything

2. **Too Much Data**
   - Browser's built-in viewers have limits
   - Large sites may exceed limits
   - Use: Settings → DevTools → Performance
   - Check console for warnings

3. **Broken JSON**
   - Some special characters may break JSON
   - Try: `Get-Content assets.json | ConvertFrom-Json` in PowerShell
   - This validates JSON and shows real issues

---

### ❌ Nothing Extracted (Empty Results)

**Problem**: Extraction completes but "assets.json" is empty or only has metadata.

**Solutions**:
1. **Check Options**
   - Make sure at least one option is checked
   - If all unchecked, nothing extracts
   - Check the boxes you want

2. **Website Type**
   - Some sites have no text elements (games, apps)
   - Try a regular website like Wikipedia or YouTube
   - Check if results are really empty

3. **JavaScript Not Loaded**
   - Some sites load content dynamically
   - Wait 5-10 seconds after page loads
   - Then click "Extract Assets"

---

### ✅ Testing on Known Good Sites

Test the extension on these sites to verify it works:

✓ Very Good:
- Wikipedia (lots of text and images)
- GitHub (clean design with fonts)
- Wikipedia (simple, reliable)

✓ Good:
- CSS-Tricks (animation examples)
- Dribbble (design inspiration, images)
- CodePen (animations and colors)

✗ Won't Work:
- `chrome://extensions/` (system page)
- Gmail (Google blocks extensions)
- Banking sites (security restrictions)

---

## Advanced Troubleshooting

### Enable Debug Mode

1. Open `popup.js`
2. Change `console.log` calls:
```javascript
// Add at top of popup.js
console.log('Website Cloner Debug Mode ON');
```

3. Open DevTools: F12
4. Look for messages in Console

### Check Content Script Loading

In DevTools Console (F12):
```javascript
// Should return true if content script loaded
chrome.runtime.getManifest()
```

### Manual Data Recovery

If nothing extracts, try this in the page console:
```javascript
// Copy and paste in page console (F12)
copy(document.querySelectorAll('*').length)
// Shows number of elements
```

---

## Still Not Working?

### Detailed Debugging Steps:

1. **Reproduce the issue**
   - Visit specific website
   - Check which options enabled
   - Write down exact error message

2. **Check the Extension**
   - Go to `chrome://extensions/`
   - Find Website Cloner
   - Click "Errors" to see any issues
   - Write down error messages

3. **Test Manually**
   - Right-click page → "Inspect" (F12)
   - Go to Console tab
   - Paste this:
   ```javascript
   document.querySelectorAll('*').length
   // Should show number of elements
   ```

4. **Full Details**
   - How many elements on the page?
   - Which browser version? (Help → About)
   - Which Windows version?
   - Any error messages? (Copy them exactly)

---

## Performance Optimization

If extraction is slow:

1. **In config.js**, change:
```javascript
batchSize: 50,  // Instead of 100
maxTextItems: 100  // Instead of 200
```

2. **Disable heavy options**:
   - Uncheck "HTML Structure"
   - Uncheck "Images"
   - Uncheck "3D Models"

3. **Close other tabs**:
   - Each tab uses browser resources
   - Close unnecessary tabs

---

## Contact Support

If the above doesn't help:
1. Check README.md for overview
2. Try QUICKSTART.md for basics
3. Verify all files are present
4. Reinstall following installation steps

---

**Last Updated**: April 2026  
**Extension Version**: 1.0  
**Chrome Version Required**: 90+

