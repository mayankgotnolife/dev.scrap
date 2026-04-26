# Security Policy

## Supported Versions

| Version | Supported |
|---------|-----------|
| 1.0.x   | ✅ Yes   |

## Reporting a Vulnerability

**Do NOT open a public GitHub issue for security vulnerabilities.**

If you discover a security issue, please email us instead:

1. **Email**: security@dev.scrap (replace with your email)
2. **Subject**: [SECURITY] Description of vulnerability
3. **Include**:
   - Description of the vulnerability
   - Steps to reproduce (if applicable)
   - Potential impact
   - Suggested fix (if you have one)

We will acknowledge your email within 48 hours and provide updates every 5 days.

## Security Considerations

### What We Protect

✅ **Secure:**
- All data processing happens locally in your browser
- No data is sent to external servers
- No analytics or tracking
- Open source code is auditable
- Respects browser security policies

### What We Don't Protect

⚠️ **Out of Scope:**
- Browser security issues (not our responsibility)
- Third-party library vulnerabilities (report to library maintainers)
- User's own system security
- Network security between user and websites

## Security Best Practices

### For Users

1. **Keep Chrome Updated**
   - Regular Chrome updates include security patches
   - Enable automatic updates in Chrome

2. **Only Use Trusted Websites**
   - Don't extract from untrusted sources
   - Be careful with extracted scripts

3. **Check Extracted Code**
   - Always review JavaScript before using it
   - Be cautious with eval() or dynamic execution

4. **Secure Your Computer**
   - Use antivirus software
   - Keep your OS updated
   - Use firewall protection

### For Developers

1. **No Secrets in Code**
   - Never commit API keys
   - Never commit passwords
   - Use .gitignore for sensitive files

2. **Validate Input**
   - Don't trust extracted data
   - Verify URLs and sources
   - Sanitize HTML output

3. **Keep Dependencies Updated**
   - Review library updates
   - Check for security patches
   - Update manifest version when needed

## Browser Security

### Content Security Policy

This extension respects Chrome's security model:

- **Sandboxed content scripts** - Limited DOM access
- **Cross-origin restrictions** - CORS policies enforced
- **Manifest validation** - Chrome verifies manifest.json
- **Permission scoping** - Only needed permissions requested

### What We Filter

❌ **Not Extracted:**
- Sensitive form data
- Password fields
- Hidden authentication tokens
- HTTPS-only passwords
- Encrypted content

✅ **Safely Extracted:**
- Public CSS colors
- Typography information
- Image URLs
- Animation definitions
- Page structure

## Incident Response

If a security issue is discovered:

1. **Assessment** - We evaluate the severity
2. **Fix Development** - Create and test patch
3. **Release** - Push update to Chrome Web Store
4. **Notification** - Notify affected users
5. **Disclosure** - Publish security advisory

### Severity Levels

🔴 **Critical**
- Remote code execution
- Complete data leak
- System compromise

🟠 **High**
- Privilege escalation
- Partial data exposure
- Major functionality bypass

🟡 **Medium**
- Important data leak
- Denial of service
- Workaround available

🟢 **Low**
- Minor issue
- Unlikely to occur
- Limited impact

## Version History

| Version | Date | Status | Notes |
|---------|------|--------|-------|
| 1.0.0 | 2026-04-26 | ✅ Secure | Initial release |

## Contact

- **Security Email**: security@dev.scrap
- **GitHub Issues**: [Use for non-security issues only](https://github.com/yourusername/dev.scrap/issues)
- **Discussions**: [Ask questions here](https://github.com/yourusername/dev.scrap/discussions)

## Credits

We appreciate the security research community. If your security report leads to a fix, we'll credit you (with permission) in the release notes.

## Additional Resources

- [Chrome Extension Security](https://developer.chrome.com/docs/extensions/mv3/security/)
- [OWASP Security Guidelines](https://owasp.org/)
- [Web Security Best Practices](https://developer.mozilla.org/en-US/docs/Web/Security)

---

**Thank you for helping keep dev.scrap secure!** 🔐

