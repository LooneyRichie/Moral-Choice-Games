# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |

## Reporting a Vulnerability

We take the security of Moral Choice Games seriously. If you discover a security vulnerability, please follow these steps:

### 1. **Do NOT** create a public GitHub issue for security vulnerabilities

### 2. Report privately via:
- **Email**: Create an issue on GitHub with the title "Security Report" and we'll provide a private contact method
- **GitHub Security Advisory**: Use GitHub's private vulnerability reporting feature

### 3. Include the following information:
- Type of vulnerability (XSS, injection, etc.)
- Location of the vulnerability (file/line number if possible)
- Steps to reproduce the issue
- Impact assessment
- Suggested fix (if you have one)

### 4. Response Timeline:
- **Initial Response**: Within 48 hours
- **Status Update**: Within 1 week
- **Fix Timeline**: Depends on severity
  - Critical: 24-48 hours
  - High: 1 week
  - Medium: 2-4 weeks
  - Low: Next release cycle

## Security Measures Implemented

### Input Sanitization
- All user inputs are sanitized using our custom sanitization utilities
- HTML entities are escaped to prevent XSS attacks
- Input length limits are enforced
- Rate limiting prevents abuse

### Content Security Policy
- Recommended CSP headers for production deployment
- Restrictions on inline scripts and external resources
- Protection against clickjacking and content injection

### Data Privacy
- No personally identifiable information is collected
- All game data is stored locally in the browser
- No server-side data transmission by default
- Optional analytics with explicit user consent

### Dependencies
- Regular dependency updates
- Automated vulnerability scanning
- Use of well-maintained, popular packages only

## Security Best Practices for Contributors

### Code Security
1. **Never** include sensitive information in code
2. Validate all inputs, even from internal sources
3. Use our sanitization utilities for any user-facing data
4. Follow the principle of least privilege
5. Keep dependencies up to date

### Pull Request Guidelines
1. Run `npm audit` before submitting
2. Include security considerations in PR descriptions
3. Test with malicious inputs where applicable
4. Document any security implications of changes

### Deployment Security
1. **Always** use HTTPS in production
2. Implement recommended security headers
3. Keep hosting platform updated
4. Monitor for suspicious activity
5. Use environment variables for configuration

## Known Security Considerations

### Client-Side Application
- This is a client-side React application with no backend
- All security measures are defensive and cannot prevent determined attackers
- Consider this when adding sensitive features

### Local Storage
- Game data is stored in browser localStorage
- Data could be manipulated by users
- Don't rely on client-side data for security decisions

### Third-Party Dependencies
- We minimize external dependencies
- All dependencies are regularly audited
- Consider security implications before adding new packages

## Security Updates

Security updates will be:
1. Prioritized based on severity
2. Released as patch versions (e.g., 1.0.1)
3. Documented in release notes
4. Announced via GitHub releases

## Questions?

If you have questions about this security policy or need to report a vulnerability, please create a GitHub issue with the label "security" (for general questions) or follow the private reporting process above (for vulnerabilities).