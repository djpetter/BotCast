# Complete Testing Guide - Adaptive Card Builder

Before publishing your app, use this comprehensive testing checklist to ensure everything works correctly and securely.

---

## 🧪 1. Functional Testing Checklist

### Bot Setup Screen

**Connection Testing:**
- [ ] Valid bot token connects successfully
- [ ] Invalid bot token shows error message
- [ ] Empty token field shows validation error
- [ ] Token masking works (eye icon toggle)
- [ ] Success message shows bot name correctly
- [ ] Auto-advance to space selection works
- [ ] "Card preserved" notice shows when returning with card data
- [ ] Security notice is displayed and readable

**Expected Errors to Test:**
- Invalid token format → "Invalid bot token or connection failed"
- Network disconnected → Connection error message
- Expired token → Authentication failure

---

### Space Selector Screen

**Space Loading:**
- [ ] Spaces load after successful bot connection
- [ ] Space list displays all bot's spaces
- [ ] Search filter works in real-time
- [ ] Selected space highlights with blue border
- [ ] Checkmark appears on selected space
- [ ] Direct messages show lock icon
- [ ] Group spaces show users icon
- [ ] Empty state shows when no spaces available
- [ ] "Card preserved" notice shows when returning

**Navigation:**
- [ ] Back button returns to Bot Setup
- [ ] Continue button disabled until space selected
- [ ] Continue button enables after selection
- [ ] Continue advances to Card Builder

---

### Card Builder - Form Mode

**Text Fields:**
- [ ] Banner image URL accepts valid URLs
- [ ] Headline textarea supports multi-line input
- [ ] `\n` converts to actual line breaks in preview
- [ ] Introduction textarea supports markdown
- [ ] `**bold**` renders as bold in preview
- [ ] `*italic*` renders as italic in preview
- [ ] Helper text displays correctly

**Solution Demos:**
- [ ] Can add multiple demos with "+ Add Demo"
- [ ] Can remove demos with X button
- [ ] Cannot remove last demo (keeps minimum 1)
- [ ] Demo names update preview in real-time
- [ ] Demo links are validated as URLs
- [ ] Demo buttons appear correctly in preview

**Essential Demos:**
- [ ] Same behavior as Solution Demos
- [ ] Section header shows as "dCloud Essentials Demo"
- [ ] Separate from Solution Demos in preview

**Live Preview:**
- [ ] Updates in real-time as you type
- [ ] Shows banner image when URL provided
- [ ] Displays headline with line breaks
- [ ] Shows markdown formatting
- [ ] Section headers appear in blue (accent color)
- [ ] Demo buttons aligned to the right
- [ ] Error state shows for invalid cards

---

### Card Builder - JSON Mode

**JSON Editor:**
- [ ] Shows generated JSON when switching from Form
- [ ] JSON is properly formatted (2-space indentation)
- [ ] Can edit JSON directly
- [ ] Real-time validation shows errors
- [ ] Valid JSON shows green checkmark
- [ ] Invalid JSON shows red error message
- [ ] "Format" button prettifies JSON
- [ ] "Import" button accepts .json files
- [ ] "Sync from Form" button appears after manual edits
- [ ] Clicking "Sync from Form" regenerates from form data

**Bidirectional Sync:**
- [ ] Building in Form updates JSON when switching tabs
- [ ] Editing JSON updates preview immediately
- [ ] Switching back to Form preserves data
- [ ] Complex JSON structures are parsed correctly
- [ ] Banner image extracted from JSON
- [ ] Demos extracted with names and links

---

### Preview & Post Screen

**Preview Display:**
- [ ] Selected space summary shows correctly
- [ ] Final card preview renders accurately
- [ ] Matches what will appear in Webex

**Posting:**
- [ ] "Post Adaptive Card" button works
- [ ] Loading spinner shows while posting
- [ ] Success message appears after posting
- [ ] Card actually appears in Webex space
- [ ] Error message shows if posting fails

**Delete Functionality:**
- [ ] "Delete Message" button appears after successful post
- [ ] Button shows "Deleting..." while processing
- [ ] Success message appears after deletion
- [ ] Card actually removed from Webex space
- [ ] Error handling works if deletion fails

**Create Another:**
- [ ] "Create Another" button appears after post/delete
- [ ] Returns to Card Builder
- [ ] Form is cleared for new card

---

### Header & Navigation

**Header Buttons:**
- [ ] "Session-only" indicator always visible
- [ ] "Change Space" appears when space is selected
- [ ] "Change Bot" appears when bot is connected
- [ ] "Clear All" appears when bot is connected
- [ ] "Clear All" is in red color

**Change Space:**
- [ ] Keeps bot connection
- [ ] Keeps card data
- [ ] Returns to Space Selector
- [ ] Shows "card preserved" notice

**Change Bot:**
- [ ] Keeps card data
- [ ] Clears bot connection
- [ ] Clears spaces
- [ ] Returns to Bot Setup
- [ ] Shows "card preserved" notice

**Clear All:**
- [ ] Clears everything
- [ ] Returns to Bot Setup
- [ ] No preservation notice

**Step Navigation:**
- [ ] Shows current step highlighted
- [ ] Completed steps show checkmark
- [ ] Can click previous steps to navigate
- [ ] Cannot click locked (future) steps
- [ ] Step labels are clear

---

## 🔒 2. Security Testing Checklist

### Session Storage Security

**No Persistence:**
- [ ] Close browser tab → reopen app → all data cleared
- [ ] Refresh page (Cmd+R) → all data cleared
- [ ] Check DevTools → Application → Local Storage → Empty
- [ ] Check DevTools → Application → Session Storage → Empty
- [ ] Check DevTools → Application → Cookies → None set
- [ ] Check DevTools → Application → IndexedDB → Empty

**How to Test:**
```bash
1. Open Chrome DevTools (Cmd+Option+I)
2. Go to Application tab
3. Check each storage type:
   - Local Storage: Should be empty
   - Session Storage: Should be empty
   - Cookies: Should show none from your app
   - IndexedDB: Should be empty
4. Build a complete card
5. Refresh the page
6. Check storage again - should still be empty
7. Verify all data is gone from the app
```

---

### Token Security

**Token Masking:**
- [ ] Token field shows dots/bullets by default
- [ ] Eye icon toggles visibility
- [ ] Token never appears in DevTools console logs
- [ ] Token never appears in Network tab responses
- [ ] Token not visible in React DevTools state

**How to Test:**
```bash
1. Open DevTools → Console tab
2. Paste bot token and connect
3. Check console - no token should appear
4. Go to Network tab
5. Look at API requests
6. Verify Authorization header shows [FILTERED] or similar
7. Check Response bodies - no token echoed back
```

**Token Transmission:**
- [ ] Only sent via HTTPS
- [ ] Only sent to webexapis.com domain
- [ ] Sent in Authorization header (not URL)
- [ ] Never logged or stored

---

### Input Validation & XSS Prevention

**Test XSS Attempts:**
- [ ] Try `<script>alert('xss')</script>` in headline → Should be escaped
- [ ] Try `<img src=x onerror=alert('xss')>` → Should be escaped
- [ ] Try `javascript:alert('xss')` in links → Should fail gracefully
- [ ] All user input is sanitized before display

**How to Test:**
```bash
1. In headline field, enter: <script>alert('XSS')</script>
2. Check preview - should show as text, not execute
3. In demo link, enter: javascript:alert('xss')
4. Try to post - should either strip it or fail safely
5. Check Webex card - nothing should execute
```

---

### API Security

**Network Inspection:**
- [ ] All API calls use HTTPS (not HTTP)
- [ ] Only calls to webexapis.com domain
- [ ] No calls to unknown third-party services
- [ ] Authorization headers properly formed
- [ ] No sensitive data in URL parameters

**How to Test:**
```bash
1. Open DevTools → Network tab
2. Clear network log
3. Complete full app flow (connect → select → build → post)
4. Review all network requests:
   - All should be HTTPS
   - All should be to webexapis.com
   - Look for any unexpected domains
   - Verify Authorization headers present
   - No tokens in URL query strings
```

**Expected Network Calls:**
- `GET https://webexapis.com/v1/people/me` - Bot validation
- `GET https://webexapis.com/v1/rooms` - Fetch spaces
- `POST https://webexapis.com/v1/messages` - Post card
- `DELETE https://webexapis.com/v1/messages/{id}` - Delete card

---

### Content Security

**Adaptive Card Injection:**
- [ ] Cannot inject malicious card content
- [ ] Card structure follows Cisco dCloud format
- [ ] URLs are validated before posting
- [ ] Banner image URLs are validated

**How to Test:**
```bash
1. Switch to JSON mode
2. Try to inject malicious content:
{
  "type": "AdaptiveCard",
  "version": "1.3",
  "body": [{
    "type": "TextBlock",
    "text": "<script>alert('xss')</script>"
  }]
}
3. Check preview - should be escaped
4. Post to Webex - should display safely
```

---

## 🌐 3. Browser Compatibility Testing

### Desktop Browsers

**Chrome/Edge (Chromium):**
- [ ] Full functionality works
- [ ] UI renders correctly
- [ ] No console errors
- [ ] Smooth animations

**Safari:**
- [ ] Full functionality works
- [ ] CSS grid/flexbox renders correctly
- [ ] Font rendering is clean
- [ ] No webkit-specific issues

**Firefox:**
- [ ] Full functionality works
- [ ] All features work
- [ ] No Firefox-specific errors

**Minimum Versions:**
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

---

## ♿ 4. Accessibility Testing

### Keyboard Navigation

**Tab Order:**
- [ ] Tab moves through elements in logical order
- [ ] Shift+Tab moves backwards
- [ ] All interactive elements reachable
- [ ] Focus indicators visible (blue ring)
- [ ] No keyboard traps

**How to Test:**
```bash
1. Click in address bar
2. Press Tab repeatedly
3. Verify you can reach:
   - Token input
   - Eye icon button
   - Test Connection button
   - Space selection cards
   - All form fields
   - All buttons
4. Try navigating entire flow with keyboard only
```

**Keyboard Shortcuts:**
- [ ] Enter submits forms
- [ ] Escape closes modals (if any)
- [ ] Arrow keys work in lists

---

### Screen Reader Testing

**VoiceOver (Mac):**
```bash
1. Enable VoiceOver: Cmd+F5
2. Navigate app with VO+Arrow keys
3. Verify announcements are clear:
   - Button labels
   - Form field labels
   - Error messages
   - Success messages
4. All images have alt text
5. ARIA labels present where needed
```

**Required ARIA:**
- [ ] `aria-label` on icon-only buttons
- [ ] `aria-invalid` on error inputs
- [ ] `aria-describedby` for helper text
- [ ] `role` attributes on custom components

---

### Visual Accessibility

**Color Contrast:**
- [ ] Text readable on backgrounds (WCAG AA: 4.5:1)
- [ ] Button text readable
- [ ] Error messages visible
- [ ] No color-only information

**How to Test:**
```bash
1. Use browser extension: "WCAG Color Contrast Checker"
2. Or DevTools → Lighthouse → Accessibility audit
3. Check all text/background combinations
4. Minimum ratio: 4.5:1 for normal text, 3:1 for large text
```

**Zoom Testing:**
- [ ] 200% zoom still usable
- [ ] No horizontal scrolling at 150%
- [ ] Text remains readable

---

## ⚡ 5. Performance Testing

### Load Time

**Metrics:**
- [ ] Initial load < 3 seconds
- [ ] Time to interactive < 5 seconds
- [ ] No layout shifts

**How to Test:**
```bash
1. Open DevTools → Lighthouse tab
2. Run Performance audit
3. Check scores:
   - Performance: 90+
   - Accessibility: 90+
   - Best Practices: 90+
4. Review opportunities for improvement
```

### Bundle Size

**Check Build Size:**
```bash
npm run build

# Check dist/ folder size
du -sh dist/

# Should be under 500KB (compressed)
```

---

## 📱 6. Mobile/Responsive Testing

**Breakpoints:**
- [ ] Mobile (< 640px) - Single column layout
- [ ] Tablet (640-1024px) - Adjusted spacing
- [ ] Desktop (1024px+) - Full two-column layout

**How to Test:**
```bash
1. Open DevTools → Device Toolbar (Cmd+Shift+M)
2. Test these sizes:
   - iPhone 12 Pro (390px)
   - iPad (768px)
   - Desktop (1280px)
3. Verify:
   - Layout adapts appropriately
   - No horizontal scrolling
   - Buttons are tappable (44x44px minimum)
   - Text is readable
```

---

## 🚀 7. Pre-Deployment Checklist

### Code Quality

- [ ] No console.log() statements in production code
- [ ] No commented-out code blocks
- [ ] No TODO comments remaining
- [ ] ESLint shows no errors: `npm run lint`
- [ ] All components have clear names
- [ ] Functions have descriptive names

### Build Testing

```bash
# Test production build
npm run build
npm run preview

# Verify:
- [ ] App runs in production mode
- [ ] No build errors
- [ ] No warnings
- [ ] Assets load correctly
- [ ] Environment is "production"
```

### Documentation

- [ ] README.md is up to date
- [ ] SECURITY.md is complete
- [ ] QUICKSTART.md works for new users
- [ ] All setup steps are accurate
- [ ] Screenshots/examples are current

### Dependencies

```bash
# Check for vulnerabilities
npm audit

# Update if needed (test after updating!)
npm audit fix

# Verify no critical vulnerabilities
```

### Git Hygiene

- [ ] .gitignore includes node_modules, dist, .env
- [ ] No secrets in commit history
- [ ] Commit messages are clear
- [ ] Version is bumped in package.json

---

## 🎯 8. End-to-End Test Script

**Complete User Journey:**

```
Test 1: First-Time User
1. [ ] Open app (fresh)
2. [ ] See Bot Setup screen
3. [ ] Enter invalid token → See error
4. [ ] Enter valid token → Connect successfully
5. [ ] Auto-advance to Space Selector
6. [ ] Search for a space
7. [ ] Select a space
8. [ ] Continue to Card Builder
9. [ ] Fill in all fields with markdown
10. [ ] Add multiple demos
11. [ ] Check Live Preview updates
12. [ ] Toggle to JSON mode
13. [ ] See generated JSON
14. [ ] Toggle back to Form
15. [ ] Continue to Preview & Post
16. [ ] Review card
17. [ ] Post card
18. [ ] See success message
19. [ ] Check Webex - card is there!
20. [ ] Delete card
21. [ ] Check Webex - card is gone!
22. [ ] Click Create Another
23. [ ] Build new card
24. [ ] Post successfully

Test 2: Change Bot/Space
1. [ ] Build a card
2. [ ] Click "Change Space"
3. [ ] See "card preserved" notice
4. [ ] Select different space
5. [ ] Go to Preview & Post
6. [ ] Card is still there!
7. [ ] Post to new space
8. [ ] Click "Change Bot"
9. [ ] See "card preserved" notice
10. [ ] Enter different bot token
11. [ ] Select space
12. [ ] Card is still there!
13. [ ] Post with new bot

Test 3: Session Clearing
1. [ ] Build a complete card
2. [ ] Refresh page (Cmd+R)
3. [ ] All data cleared
4. [ ] Back at Bot Setup
5. [ ] No card data
```

---

## 🔐 9. Security Verification

**Final Security Checks:**

```bash
# 1. Check for hardcoded secrets
grep -r "AKIA" src/  # AWS keys
grep -r "ghp_" src/  # GitHub tokens
grep -r "sk_" src/   # Stripe keys
# Should find: Nothing

# 2. Check for console.log with sensitive data
grep -r "console.log.*token" src/
grep -r "console.log.*password" src/
# Should find: Nothing in production code

# 3. Verify no localStorage usage
grep -r "localStorage" src/
grep -r "sessionStorage" src/
# Should find: Only in comments/documentation

# 4. Check API endpoints
grep -r "http://" src/  # Should only be https://
grep -r "fetch" src/    # Review all API calls
```

---

## 📋 10. Launch Checklist

**Before Going Live:**

- [ ] All functionality tests pass
- [ ] All security tests pass
- [ ] Browser compatibility verified
- [ ] Accessibility tested (keyboard + screen reader)
- [ ] Performance score 90+
- [ ] Mobile responsive
- [ ] Production build tested
- [ ] No console errors
- [ ] No security vulnerabilities (npm audit)
- [ ] Documentation complete
- [ ] Test with real users
- [ ] Have rollback plan ready

**Deployment Readiness:**

- [ ] Choose hosting (Vercel, Netlify, GitHub Pages)
- [ ] Configure custom domain (optional)
- [ ] Set up HTTPS (automatic on most platforms)
- [ ] Test deployed version thoroughly
- [ ] Monitor for errors after launch
- [ ] Have support contact ready

---

## 🎓 Testing Tools Recommendations

### Browser Extensions

- **WAVE** - Accessibility checker
- **axe DevTools** - Accessibility testing
- **WCAG Color Contrast Checker** - Color validation
- **React Developer Tools** - Component debugging

### Online Tools

- **Lighthouse** (Chrome DevTools) - Performance + Accessibility
- **WebAIM Contrast Checker** - Color contrast validation
- **Adaptive Cards Designer** - Validate card JSON
- **JSON Validator** - Validate JSON syntax

### Command Line

```bash
# Lint code
npm run lint

# Check bundle size
npm run build
ls -lh dist/

# Security audit
npm audit

# Run in production mode
npm run preview
```

---

## ✅ Sign-Off Checklist

**Before publishing, confirm:**

- [ ] I have tested all core features
- [ ] I have verified security measures
- [ ] I have tested on multiple browsers
- [ ] I have tested keyboard navigation
- [ ] I have run accessibility checks
- [ ] I have checked performance metrics
- [ ] I have tested the production build
- [ ] I have reviewed all documentation
- [ ] I have no security vulnerabilities
- [ ] I am ready to launch! 🚀

---

**Testing Version**: 1.0  
**Last Updated**: December 2025  
**Next Review**: Before each major release

