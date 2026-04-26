# Website Cloner - Quick Start Guide

## Installation (2 minutes)

### Step 1: Download Libraries
Run the setup script in PowerShell:
```powershell
# Navigate to the website-cloner folder
cd "D:\coding\study\web start\website-cloner"

# Run the setup script
.\setup.ps1
```

**Or use the batch file on Windows:**
```cmd
setup.bat
```

### Step 2: Load into Chrome
1. Open **Chrome**
2. Go to **chrome://extensions/**
3. Enable **"Developer mode"** (toggle in top-right)
4. Click **"Load unpacked"**
5. Select the `website-cloner` folder
6. ✓ Done! You're ready to use it

## Basic Usage

### Example 1: Clone a Website's Color Scheme
1. Visit any website (e.g., www.github.com)
2. Click the Website Cloner icon
3. Uncheck everything except **Colors**
4. Click **Extract Assets**
5. Click **Download ZIP**
6. Open the ZIP file → Look in `colors/palette.json`
7. You now have the complete color palette!

### Example 2: Extract Text with Styling
1. Visit a website with interesting typography
2. Click Website Cloner
3. Keep only **Text & Styling** checked
4. Click **Extract Assets**
5. Click **View Data** to see the structured text with all style properties
6. Use this for recreating the typography on your own site

### Example 3: Download All Assets
1. Click Website Cloner
2. Leave all options checked (or select what you want)
3. Click **Extract Assets**
4. Click **Download ZIP**
5. The ZIP contains organized folders:
   ```
   website-clone/
   ├── text/
   ├── colors/
   ├── images/
   ├── videos/
   ├── fonts/
   ├── animations/
   ├── dom/
   └── assets.json
   ```

## Common Tasks

### Extract Images Only
✓ Check only **Images**  
✓ Click Extract Assets  
✓ Download ZIP  
→ Get all image URLs and metadata in `images/metadata.json`

### Find All Animations
✓ Check only **Animations**  
✓ Click Extract Assets  
→ See all CSS @keyframes and transitions

### Get Font Information
✓ Check only **Fonts**  
✓ Click Extract Assets  
→ All @font-face declarations in `fonts/fonts.json`

### Extract Page Structure
✓ Check **HTML Structure**  
✓ Click Extract Assets  
→ Complete HTML in `dom/structure.html`  
(Best for analyzing page layout)

## Tips & Tricks

### Tip 1: Large Websites
If a site is very large and the extension slows down:
- Uncheck **Images** (they're often the bulk of data)
- Uncheck **HTML Structure** (can be very large)
- Focus on **Text**, **Colors**, and **Fonts**

### Tip 2: Finding Hex Codes
Extract **Colors only** to get a plain list of all hex codes in the style palette.

### Tip 3: Animation Inspiration
Extract **Animations** from sites with interesting hover effects and transitions.

### Tip 4: Font Matching
Extract **Fonts** to see exactly what fonts a website uses, then use WhatFont or similar tools to find commercial equivalents.

### Tip 5: Structure Analysis
Extract **HTML Structure** (without images) to understand the page layout and semantic structure.

## Keyboard Shortcuts

Currently, the extension uses the toolbar icon. Future versions may support:
- `Ctrl+Shift+E` - Toggle extraction
- Right-click context menu

## Data Privacy

- ✓ All processing happens **locally** in your browser
- ✓ No data is sent to any server
- ✓ Nothing is stored on the internet
- ✓ Windows only: All downloads saved to your Downloads folder
- ✓ MAC: Same - local only

## File Output

All extracted data is organized as:

```
website-clone-[timestamp].zip
├── assets.json                # Complete extraction summary
├── text/
│   └── content.json          # Text with styling
├── colors/
│   └── palette.json          # Color list
├── fonts/
│   └── fonts.json            # Font declarations
├── images/
│   └── metadata.json         # Image URLs and info
├── videos/
│   └── metadata.json         # Video metadata
├── animations/
│   ├── animations.json       # CSS animations
│   └── keyframes.css         # @keyframes code
├── models3d/
│   └── metadata.json         # 3D model info
└── dom/
    └── structure.html        # Page HTML
```

## Troubleshooting Quick Fixes

| Problem | Solution |
|---------|----------|
| Icon doesn't appear | Refresh the page, try another site |
| Gets stuck on "Extracting" | Refresh page, try a smaller site |
| Can't download images | CORS - site blocks downloads, just get metadata |
| ZIP file is huge | Disable Images and HTML Structure |
| Crashes on complex site | Visit simpler sites, or disable some options |

## Advanced: Viewing the Data

### In Browser (Modern)
Click "View Data" → Opens in new window with JSON viewer

### Using a JSON Editor
1. Download ZIP
2. Open `assets.json` in VS Code or similar
3. Use built-in JSON viewer

### Command Line (PowerShell)
```powershell
$json = Get-Content assets.json | ConvertFrom-Json
$json.colors  # View colors
$json.text    # View text
```

## Need Help?

1. **Check README.md** - Full documentation
2. **See TROUBLESHOOTING.md** - Detailed issue solutions
3. **Review config.js** - Advanced configuration options

---

**Quick Reference:**
- 🎯 **Main Use**: Extract website design assets
- ⚡ **Speed**: Usually 2-5 seconds per site
- 💾 **Output**: Organized ZIP file
- 🔒 **Privacy**: 100% local processing
- 🚀 **Latest Version**: 1.0

