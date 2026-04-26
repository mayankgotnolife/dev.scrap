# Contributing to dev.scrap

Thank you for your interest in contributing to **dev.scrap**! We welcome contributions from everyone. This document provides guidelines and instructions for contributing.

## 📋 Code of Conduct

Please be respectful and constructive in all interactions. We're building a welcoming community for all contributors.

## 🐛 Reporting Bugs

Found a bug? Please create an issue with:

1. **Descriptive title** - Clear description of the problem
2. **Steps to reproduce** - Exact steps to recreate the issue
3. **Expected behavior** - What should happen
4. **Actual behavior** - What actually happens
5. **Screenshots** - If applicable
6. **Environment** - Chrome version, OS, extension version

**Example:**
```
Title: Extract button doesn't work on GitHub.com

Steps:
1. Install extension
2. Go to github.com
3. Click dev.scrap icon
4. Select all options
5. Click "Extract Assets"

Expected: Progress bar appears
Actual: Nothing happens, no error shown

Chrome: 120.0.6099.129
OS: Windows 10
```

## ✨ Feature Requests

Have a great idea? We'd love to hear it!

1. Check [existing issues](https://github.com/yourusername/dev.scrap/issues) first
2. Describe what you want and why
3. Provide examples if possible

**Example:**
```
Title: Export extracted colors to CSS file

Description:
When extracting colors, it would be useful to export them directly to a CSS 
custom properties file for easy integration into projects.

Example output:
:root {
  --color-1: #667eea;
  --color-2: #764ba2;
  // etc
}
```

## 🔧 Development Setup

### Prerequisites
- Google Chrome 90+
- Text editor (VS Code recommended)
- Git

### Steps

1. **Fork the repository**
   ```bash
   # Go to: https://github.com/yourusername/dev.scrap
   # Click "Fork" button
   ```

2. **Clone your fork**
   ```bash
   git clone https://github.com/YOUR-USERNAME/dev.scrap.git
   cd dev.scrap
   ```

3. **Create a branch**
   ```bash
   git checkout -b feature/your-feature-name
   # or
   git checkout -b fix/bug-description
   ```

4. **Load unpacked in Chrome**
   - Open Chrome → `chrome://extensions/`
   - Enable Developer mode
   - Click "Load unpacked"
   - Select your cloned folder

5. **Make your changes**
   - Edit files as needed
   - Test frequently in Chrome (refresh extension)

6. **Test thoroughly**
   - Test on multiple websites
   - Try different extraction combinations
   - Check console for errors (F12 → Console)

## 📝 Coding Standards

### JavaScript Style

```javascript
// Use const for constants
const MAX_ITEMS = 200;

// Use descriptive names
const extractColorPalette = () => {
  // implementation
};

// Use arrow functions
const items = array.map(item => item.value);

// Use proper comments
// Extracts all text elements from the page
function extractTextWithStyles() {
  // ... code ...
}
```

### File Organization

- Keep functions focused and single-responsibility
- Group related functions together
- Use descriptive function and variable names
- Comment complex logic
- Keep files under 500 lines when possible

### Comments

```javascript
// ✓ Good
// Extract colors from stylesheets using regex
const colorRegex = /#[0-9a-fA-F]{3,8}/gi;

// ✗ Avoid
// color regex
const regex = /#[0-9a-fA-F]{3,8}/gi;
```

## 🧪 Testing

### How to Test

1. **Basic functionality**
   - Test each extraction type separately
   - Test combinations of options
   - Verify ZIP creation works

2. **Different websites**
   - Simple sites (Wikipedia, CNN)
   - Complex sites (GitHub, Dribbble)
   - PWAs and modern apps

3. **Edge cases**
   - Very large websites
   - Sites with minimal styling
   - Sites with no images
   - Sites that block content

4. **Console errors**
   - Open DevTools (F12)
   - Check Console tab for errors
   - Look for any red warnings

### Test Checklist

- [ ] Extraction completes without errors
- [ ] Progress bar updates correctly
- [ ] ZIP file downloads successfully
- [ ] Data is properly organized
- [ ] No console errors or warnings
- [ ] Works on at least 3 different websites

## 📤 Submitting Changes

### Commit Messages

Use clear, descriptive commit messages:

```bash
# Good
git commit -m "Add export to CSS feature"
git commit -m "Fix ZIP download button not working"
git commit -m "Improve color extraction regex"

# Avoid
git commit -m "Fix stuff"
git commit -m "WIP"
git commit -m "asdf"
```

### Pull Request Process

1. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

2. **Create a Pull Request**
   - Go to: https://github.com/yourusername/dev.scrap/pulls
   - Click "New Pull Request"
   - Select your branch
   - Fill in the PR description

3. **PR Description Template**
   ```markdown
   ## Description
   Brief description of changes

   ## Type of Change
   - [ ] Bug fix
   - [ ] New feature
   - [ ] Documentation update
   - [ ] Performance improvement

   ## Related Issues
   Fixes #123

   ## Changes Made
   - Change 1
   - Change 2
   - Change 3

   ## Testing Done
   - [ ] Tested on Chrome 120
   - [ ] Tested on Windows/Mac/Linux
   - [ ] Tested on multiple websites

   ## Screenshots (if applicable)
   ```

4. **Wait for review**
   - Maintainers will review your PR
   - Be open to feedback
   - Make requested changes
   - Respond to comments

5. **Merge**
   - Once approved, PR will be merged
   - Your changes are now live! 🎉

## 📚 Documentation Updates

If your changes affect functionality:

1. Update relevant `.md` files
2. Update inline code comments
3. Update `config.js` comments if needed
4. Keep examples up-to-date

### Files to Update

- `README.md` - For major changes
- `docs/DEVELOPMENT.md` - For architecture changes
- `docs/QUICKSTART.md` - For user-facing features
- `docs/TROUBLESHOOTING.md` - For new solutions

## 🚫 What NOT to include

**NEVER commit:**
- `.env` files or environment variables
- API keys or secrets
- `node_modules/` or `dist/` folders
- IDE configuration files
- OS-specific files (`.DS_Store`, `Thumbs.db`)
- Personal configuration files
- Large binary files
- Old/backup code commented out long-term

## 📦 Testing Before Submission

```bash
# Check .gitignore is working
git status  # Should not show .env, node_modules, etc.

# Run extension locally
# Open chrome://extensions/
# Make sure there are no errors
```

## 🎯 Types of Contributions

### 🐛 Bug Fixes
- Found and fixed a bug? Great!
- Describe the bug and fix in your PR
- Include before/after screenshots if possible

### ✨ New Features
- Adding new extraction types
- Improving UI/UX
- Performance optimizations
- New export formats

### 📖 Documentation
- Improve existing docs
- Add missing documentation
- Fix typos and grammar
- Add examples

### 🎨 Design
- UI improvements
- Icon design
- Styling enhancements
- Accessibility improvements

## 💬 Communication

- Use GitHub Issues for bugs and features
- Use Discussions for questions and ideas
- Check existing issues before creating new ones
- Be respectful and constructive

## ✅ Checklist Before Submitting

- [ ] Code follows style guidelines
- [ ] Comments added for complex logic
- [ ] No console errors or warnings
- [ ] Tested on multiple websites
- [ ] Documentation updated
- [ ] `.gitignore` respected (no secrets)
- [ ] Commit messages are clear
- [ ] No unnecessary files included
- [ ] Branch is up-to-date with main
- [ ] PR description is complete

## 🎓 Learning Resources

- [Chrome Extension Docs](https://developer.chrome.com/docs/extensions/)
- [JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [Git Guide](https://git-scm.com/doc)
- [GitHub Flow](https://guides.github.com/introduction/flow/)

## 🙋 Questions?

- Check existing [Issues](https://github.com/yourusername/dev.scrap/issues)
- Check [Discussions](https://github.com/yourusername/dev.scrap/discussions)
- Read [Documentation](./docs)
- Ask in a new Issue or Discussion

## 📈 Recognition

Contributors are recognized in:
- GitHub Contributors page
- Release notes (for significant contributions)
- `CONTRIBUTORS.md` file (coming soon)

---

**Thank you for contributing to dev.scrap!** 🎨

Your efforts help make this extension better for everyone!

