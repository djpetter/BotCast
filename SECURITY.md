# Security Policy

## Security Architecture

This application is built with security as a first-class concern. Here's how we protect your data:

### Session-Only Data Storage

- **No Persistence**: All data exists only in browser memory (React state)
- **No localStorage**: We never write to localStorage
- **No Cookies**: No cookies are set or used
- **No Backend**: Pure client-side application with no server-side storage

### Data Handling

- **Bot Tokens**: Masked by default, stored only in memory
- **API Communication**: Direct HTTPS calls to Webex APIs only
- **Automatic Cleanup**: All data is cleared on:
  - Page refresh
  - Tab close
  - Explicit "Clear Session" action

### What This Means

✅ Your bot token never touches a server (except Webex's own APIs)  
✅ Your card data is never logged or stored  
✅ No data survives a browser refresh  
✅ No tracking or analytics  

### Best Practices

1. **Never share your bot token** with anyone
2. **Use dedicated bot accounts** for this application
3. **Regenerate tokens regularly** through Webex Developer Portal
4. **Clear session** when using shared computers
5. **Use HTTPS** - most browsers enforce this automatically

### Reporting Security Issues

If you discover a security vulnerability, please email:
security@example.com (replace with your email)

**Please do not** open public issues for security vulnerabilities.

## Compliance

- ✅ No data retention
- ✅ No user tracking
- ✅ No third-party analytics
- ✅ WCAG 2.1 Level AA compliant
- ✅ CORS-safe API calls only

## Webex API Security

This application uses the official Webex REST APIs:
- `https://webexapis.com/v1/people/me` - Bot identity verification
- `https://webexapis.com/v1/rooms` - Space listing
- `https://webexapis.com/v1/messages` - Posting cards

All API calls use Bearer token authentication over HTTPS.

## Browser Security Features Used

- Content Security Policy (CSP) ready
- Subresource Integrity (SRI) for dependencies
- Secure context (HTTPS) enforcement
- XSS protection through React's built-in escaping

---

**Last Updated**: December 2025

