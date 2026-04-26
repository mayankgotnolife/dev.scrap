# Changelog

All notable changes to dev.scrap will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-04-26

### Added

#### Core Features
- ✨ Extract text with styling information (fonts, colors, sizes, weights)
- ✨ Extract complete color palettes (Hex, RGB, RGBA, HSL, HSLA)
- ✨ Extract image URLs and metadata
- ✨ Extract video sources and properties
- ✨ Extract font declarations (@font-face)
- ✨ Extract CSS animations and transitions
- ✨ Extract HTML structure and DOM
- ✨ Detect 3D models (Three.js, Babylon.js, WebGL)

#### UI Features
- ✨ Clean, modern popup interface
- ✨ Customizable extraction options (checkboxes)
- ✨ Real-time progress indicator
- ✨ Data preview functionality
- ✨ One-click ZIP download
- ✨ Status messages and error handling

#### Asset Organization
- ✨ Automatic ZIP file creation
- ✨ Organized folder structure in ZIP
- ✨ JSON metadata for all assets
- ✨ Complete extraction summary (assets.json)

#### Configuration
- ✨ Configurable extraction limits (config.js)
- ✨ Adjustable performance settings
- ✨ Customizable default options

### Documentation
- 📖 Comprehensive README
- 📖 Quick Start guide
- 📖 Troubleshooting guide
- 📖 Development guide
- 📖 Contributing guidelines
- 📖 Installation guide

### Technical
- 🔧 Chrome Manifest v3 compatible
- 🔧 Content script for DOM extraction
- 🔧 Service worker background scripts
- 🔧 Message passing API implementation
- 🔧 JSZip integration for ZIP creation
- 🔧 FileSaver integration for downloads

---

## [Unreleased]

### Planned for v1.1
- [ ] Export to Figma design file
- [ ] Download actual image files (not just metadata)
- [ ] Export colors to CSS custom properties
- [ ] Export fonts to web font package
- [ ] Browser history integration

### Planned for v2.0
- [ ] Right-click context menu options
- [ ] Keyboard shortcuts support
- [ ] Cloud storage integration (Google Drive, Dropbox)
- [ ] Collaborative asset sharing
- [ ] AI-powered design analysis
- [ ] Compare designs from multiple websites
- [ ] Design system generator

### Under Consideration
- [ ] Firefox extension version
- [ ] Safari extension version
- [ ] Web app version
- [ ] API for programmatic access
- [ ] Plugin system for custom extractors

---

## Format Guide

- **Added** - New features or functionality
- **Changed** - Changes in existing functionality
- **Deprecated** - Soon-to-be removed features
- **Removed** - Removed features
- **Fixed** - Bug fixes
- **Security** - Security issue fixes

---

## Versioning

dev.scrap follows [Semantic Versioning](https://semver.org/):

- **MAJOR** version for incompatible changes
- **MINOR** version for new functionality (backward compatible)
- **PATCH** version for bug fixes

### Version Format: MAJOR.MINOR.PATCH

Examples:
- `1.0.0` - First release (Major)
- `1.1.0` - Add new feature (Minor)
- `1.1.1` - Fix bug (Patch)
- `2.0.0` - Breaking changes (Major)

---

## How to Report Changes

When submitting a PR, update this file following the format:

```markdown
### Added
- New feature description

### Fixed
- Bug fix description

### Changed
- Change description
```

---

## Release Process

1. Update version in `manifest.json`
2. Update `CHANGELOG.md` with all changes
3. Create release commit: `Release v1.x.x`
4. Create git tag: `v1.x.x`
5. Create GitHub release with changelog
6. Update Chrome Web Store listing

---

Last Updated: 2026-04-26

