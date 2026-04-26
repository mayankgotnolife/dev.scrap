# dev.scrap

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Chrome Web Store](https://img.shields.io/badge/Chrome%20Web%20Store-v1.0-blue)](https://chrome.google.com)
[![Version](https://img.shields.io/badge/version-1.0.0-brightgreen)](https://github.com)

A powerful Chrome extension for extracting and organizing website assets including text, colors, fonts, images, videos, animations, and HTML structure. Perfect for designers, developers, and anyone who wants to analyze and clone website designs.

## ✨ Features

### Asset Extraction
- 🎨 **Colors** - Extract complete color palettes (Hex, RGB, RGBA, HSL)
- 📝 **Text & Styling** - Capture all text with CSS properties (fonts, sizes, weights, etc.)
- 🖼️ **Images** - Extract image metadata and URLs
- 🎬 **Videos** - Capture video sources and metadata
- ✍️ **Fonts** - Identify @font-face and system fonts
- ⚡ **Animations** - Extract CSS @keyframes and transitions
- 🏗️ **HTML Structure** - Download complete DOM structure
- 🎯 **3D Models** - Detect Three.js, Babylon.js, and WebGL elements

### Smart Features
- ✅ One-click extraction with customizable options
- 📦 Organized ZIP file download with all assets
- 🔍 Live data preview before downloading
- ⚡ Fast processing (1-30 seconds depending on site size)
- 🔒 100% local processing - no cloud uploads
- 🛡️ Respects browser security (CORS policies)

## 🚀 Quick Start

### Installation

1. **Clone or Download**
   ```bash
   git clone https://github.com/yourusername/dev.scrap.git
   cd dev.scrap
   ```

2. **Load in Chrome**
   - Open Chrome → `chrome://extensions/`
   - Enable "Developer mode" (top-right)
   - Click "Load unpacked"
   - Select the `dev.scrap` folder

3. **Pin to Toolbar** (Optional)
   - Click the puzzle icon (🧩)
   - Find "dev.scrap"
   - Click the pin to add to toolbar

### Usage

1. Visit any website
2. Click the **dev.scrap** icon
3. Select which assets to extract:
   - ☑️ Text & Styling
   - ☑️ Colors
   - ☑️ Images
   - ☑️ Videos
   - ☑️ Fonts
   - ☑️ Animations
   - ☑️ HTML Structure
   - ☑️ 3D Models
4. Click **"Extract Assets"**
5. Click **"Download ZIP"** when complete

### Example Output

```
dev-scrap-[timestamp].zip
├── assets.json              # Complete extraction summary
├── text/
│   └── content.json        # Text with styling
├── colors/
│   └── palette.json        # Color palette
├── fonts/
│   └── fonts.json          # Font declarations
├── images/
│   └── metadata.json       # Image information
├── videos/
│   └── metadata.json       # Video metadata
├── animations/
│   └── animations.json     # CSS animations
└── dom/
    └── structure.html      # Page HTML
```

## 📋 Requirements

- **Browser**: Google Chrome 90.0 or higher
- **OS**: Windows, macOS, Linux
- **Storage**: ~5MB for extension + extracted files

## 📁 Project Structure

```
dev.scrap/
├── manifest.json           # Extension configuration
├── popup.html             # Extension UI
├── popup.css              # UI styling
├── popup.js               # Popup logic
├── content.js             # Main extraction engine
├── background.js          # Service worker
├── config.js              # Configuration constants
├── libs/
│   ├── jszip.min.js       # ZIP creation library
│   └── filesaver.min.js   # File download helper
├── icons/                 # Extension icons
├── .gitignore            # Git exclusions
├── README.md             # This file
└── docs/
    ├── QUICKSTART.md     # Quick start guide
    ├── TROUBLESHOOTING.md # Problem solving
    └── DEVELOPMENT.md    # Developer guide
```

## 🔧 Configuration

Edit `config.js` to customize extraction behavior:

```javascript
const CONFIG = {
  limits: {
    maxTextItems: 200,        // Max text elements
    maxImages: 100,          // Max images to extract
    maxAnimations: 50,       // Max animations
    maxDOMSize: 500 * 1024   // Max DOM size (bytes)
  },
  defaults: {
    extractText: true,
    extractColors: true,
    extractImages: true,
    // ... more options
  }
};
```

## 📊 Asset Extraction Details

### Colors
Extracts all color values from:
- CSS stylesheets
- Inline styles
- @keyframes animations
- Supports: Hex, RGB, RGBA, HSL, HSLA

### Text & Styling
Captures:
- Text content
- Font family, size, weight, style
- Color, background color
- Text alignment and spacing
- Element structure and classes

### Fonts
Identifies:
- @font-face declarations
- System fonts in use
- Font variants and weights
- Font sources (woff, woff2, ttf, etc.)

### Images
Extracts:
- Image URLs and sources
- Alt text and titles
- Dimensions (natural and displayed)
- CSS background images

### Animations
Captures:
- @keyframes animation definitions
- CSS transitions
- Transform properties
- Animation timing

## ⚡ Performance

### Extraction Times
- Small sites (< 100 elements): ~1 second
- Medium sites (100-1000 elements): ~5 seconds
- Large sites (1000+ elements): ~10-30 seconds

### Optimization Tips
1. Uncheck "Images" to speed up large sites
2. Disable "HTML Structure" for complex pages
3. Extract only needed asset types
4. Close other browser tabs to free up memory

## 🔒 Privacy & Security

- ✅ **100% local processing** - All extraction happens in your browser
- ✅ **No cloud uploads** - Data never leaves your computer
- ✅ **No tracking** - No analytics or telemetry
- ✅ **Open source** - All code is inspectable
- ✅ **Browser security** - Respects CORS and security policies

## 🐛 Troubleshooting

### Extension icon not showing
→ Click puzzle icon (🧩) in Chrome → Pin "dev.scrap"

### "Extraction not working" error
→ Refresh the page and try again

### ZIP download fails
→ Check your Downloads folder, disable download blocking in Chrome settings

### Extraction is slow
→ Uncheck "Images" and "HTML Structure" options

For more issues, see **[TROUBLESHOOTING.md](./docs/TROUBLESHOOTING.md)**

## 🚀 Development

### Getting Started
1. Clone the repository
2. Review `[DEVELOPMENT.md](./docs/DEVELOPMENT.md)` for architecture
3. Make changes to desired files
4. Test in Chrome dev mode
5. Submit improvements via pull requests

### Adding New Features

To add a new extraction type:

1. Add checkbox in `popup.html`
2. Update `getExtractionOptions()` in `popup.js`
3. Create extraction function in `content.js`
4. Add to ZIP generation in `popup.js`
5. Update documentation

See **[DEVELOPMENT.md](./docs/DEVELOPMENT.md)** for detailed guide.

## 📝 Documentation

- **[QUICKSTART.md](./docs/QUICKSTART.md)** - Quick start with examples
- **[TROUBLESHOOTING.md](./docs/TROUBLESHOOTING.md)** - Problem solving guide
- **[DEVELOPMENT.md](./docs/DEVELOPMENT.md)** - Developer documentation

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Contribution Guidelines
- Follow existing code style
- Add documentation for new features
- Test thoroughly before submitting
- Update README if needed
- No API keys or secrets in commits

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🎯 Roadmap

### v1.1 (Planned)
- [ ] Export to Figma design file
- [ ] Download actual image files (not just metadata)
- [ ] Export to CSS file
- [ ] Browser history integration

### v2.0 (Future)
- [ ] Right-click context menu options
- [ ] Keyboard shortcuts (Ctrl+Shift+E)
- [ ] Cloud storage integration
- [ ] Collaborative asset sharing
- [ ] AI-powered design analysis

## 💬 Support

- 📖 Check the [documentation](./docs)
- 🐛 Found a bug? Open an [issue](https://github.com/yourusername/dev.scrap/issues)
- 💡 Have an idea? Start a [discussion](https://github.com/yourusername/dev.scrap/discussions)

## 👨‍💻 Author

**dev.scrap** is maintained by [Your Name/Organization]

## 🙏 Acknowledgments

- [JSZip](https://stuk.github.io/jszip/) - ZIP file creation
- [FileSaver.js](https://github.com/eligrey/FileSaver.js/) - File download functionality
- Chrome Extension API documentation

## 📈 Stats

- **Version**: 1.0.0
- **Chrome Version**: 90+
- **File Size**: ~150KB
- **Extraction Speed**: 1-30 seconds
- **Max Assets**: 500+ per category

---

**Happy Scraping!** 🎨 Extract, analyze, and learn from amazing web designs.

For updates and news, follow the project on GitHub!

