# Deployment Guide - Adaptive Card Builder

How to deploy your app to production.

---

## 🚀 Recommended Hosting Platforms

All of these platforms offer:
- ✅ Free tier available
- ✅ Automatic HTTPS
- ✅ Global CDN
- ✅ Easy deployment from GitHub
- ✅ Zero backend configuration needed

---

## 1. Vercel (Recommended)

**Best for**: Vite/React apps, fastest deployment

### Step 1: Prepare Your Code

```bash
# Make sure everything is committed
git add .
git commit -m "Ready for deployment"

# Push to GitHub
git push origin main
```

### Step 2: Deploy to Vercel

**Option A: Using Vercel CLI**
```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

**Option B: Using Vercel Website**
1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "New Project"
4. Import your repository
5. Vercel auto-detects Vite settings
6. Click "Deploy"
7. Done! 🎉

**Your app will be live at:** `your-app-name.vercel.app`

### Custom Domain (Optional)

1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed
4. SSL certificate automatically provisioned

---

## 2. Netlify

**Best for**: Simple deployment, form handling

### Deploy Steps

**Option A: Drag & Drop**
```bash
# Build your app
npm run build

# Go to netlify.com
# Drag the 'dist' folder to the deploy area
# Done!
```

**Option B: GitHub Integration**
1. Go to [netlify.com](https://netlify.com)
2. Click "New site from Git"
3. Connect GitHub repository
4. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Click "Deploy site"

**Your app will be live at:** `your-app-name.netlify.app`

### Netlify Configuration

Create `netlify.toml`:
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

## 3. GitHub Pages

**Best for**: Free hosting, simple setup

### Deploy Steps

```bash
# Install gh-pages package
npm install --save-dev gh-pages

# Add to package.json scripts:
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}

# Update vite.config.js for GitHub Pages:
export default defineConfig({
  base: '/your-repo-name/',
  plugins: [react()],
})

# Deploy
npm run deploy
```

**Your app will be live at:** `username.github.io/your-repo-name/`

### Enable GitHub Pages

1. Go to repository Settings
2. Pages section
3. Source: gh-pages branch
4. Save

---

## 4. Cloudflare Pages

**Best for**: Fast global CDN, advanced features

### Deploy Steps

1. Go to [pages.cloudflare.com](https://pages.cloudflare.com)
2. Connect GitHub repository
3. Build settings:
   - Framework preset: Vite
   - Build command: `npm run build`
   - Build output directory: `dist`
4. Deploy

**Your app will be live at:** `your-app.pages.dev`

---

## 📋 Pre-Deployment Checklist

### Code Preparation

```bash
# 1. Clean install dependencies
rm -rf node_modules package-lock.json
npm install

# 2. Run linter
npm run lint

# 3. Check for security issues
npm audit

# 4. Test production build locally
npm run build
npm run preview
# Test thoroughly in preview mode!

# 5. Verify no console errors
# Open browser console while testing

# 6. Check bundle size
ls -lh dist/
# Should be reasonable (< 1MB total)
```

### Environment Variables

Since this is a **client-side only app with no backend**:
- ❌ NO API keys in code
- ❌ NO environment variables needed
- ✅ Users enter their own bot tokens at runtime
- ✅ Tokens stay in browser memory only

**No `.env` file needed for deployment!**

---

## 🔒 Security Before Deploy

### Final Security Review

```bash
# 1. No hardcoded secrets
grep -r "Bearer " src/
grep -r "token" src/ | grep -v "botToken"
# Should find no hardcoded tokens

# 2. No debug code
grep -r "console.log" src/
grep -r "debugger" src/
# Remove any found

# 3. Check .gitignore
cat .gitignore
# Should include: node_modules, dist, .env, .DS_Store

# 4. Verify HTTPS only
grep -r "http://" src/
# Should only find comments or https://
```

### Content Security Policy (Optional)

Add to `index.html` `<head>`:
```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               script-src 'self' 'unsafe-inline'; 
               style-src 'self' 'unsafe-inline'; 
               img-src 'self' https: data:; 
               connect-src 'self' https://webexapis.com;">
```

---

## 🎯 Deployment Configuration

### vite.config.js (Production)

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false, // Set to true for debugging
    minify: 'esbuild',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          adaptive: ['adaptivecards']
        }
      }
    }
  },
  server: {
    port: 3000,
  }
})
```

---

## 📊 Post-Deployment Checklist

### Immediately After Deploy

- [ ] Visit the deployed URL
- [ ] Check browser console for errors
- [ ] Test full user flow (bot → space → build → post)
- [ ] Verify all features work
- [ ] Test on mobile device
- [ ] Test in different browsers
- [ ] Check HTTPS is working (padlock icon)
- [ ] Verify no mixed content warnings

### Performance Check

```bash
# Run Lighthouse audit on deployed URL
# In Chrome DevTools:
# 1. Open DevTools (F12)
# 2. Go to Lighthouse tab
# 3. Click "Analyze page load"

# Target scores:
- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 90+
```

---

## 🌐 Custom Domain Setup

### Using Vercel

1. Go to Project Settings → Domains
2. Add your domain (e.g., `cards.example.com`)
3. Add DNS records (shown in dashboard):
   ```
   Type: A
   Name: @ (or subdomain)
   Value: 76.76.21.21
   ```
4. Wait for DNS propagation (5-60 minutes)
5. SSL auto-configured ✓

### Using Netlify

1. Go to Site Settings → Domain Management
2. Add custom domain
3. Update DNS:
   ```
   Type: CNAME
   Name: www
   Value: your-site.netlify.app
   ```
4. SSL auto-configured ✓

---

## 🔄 Continuous Deployment

### Auto-Deploy on Git Push

All platforms support this:

1. **Connect GitHub repository**
2. **Configure build settings** (one-time)
3. **Push to main branch**:
   ```bash
   git add .
   git commit -m "Update feature X"
   git push origin main
   ```
4. **Auto-deploy triggered** 🚀
5. **Live in 1-2 minutes**

### Branch Deploys

- `main` branch → Production
- `develop` branch → Staging
- Pull requests → Preview deployments

---

## 📈 Monitoring & Analytics

### Error Monitoring (Optional)

**Sentry** (Free tier available):
```bash
npm install @sentry/react

# In src/main.jsx:
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  environment: "production",
});
```

### Usage Analytics (Optional)

**Plausible** or **Google Analytics**:
```html
<!-- Add to index.html -->
<script defer data-domain="yourdomain.com" 
        src="https://plausible.io/js/script.js">
</script>
```

---

## 🛠️ Troubleshooting

### Build Fails

**Error**: "Cannot find module"
```bash
# Solution: Clean install
rm -rf node_modules package-lock.json
npm install
npm run build
```

**Error**: "Out of memory"
```bash
# Solution: Increase Node memory
export NODE_OPTIONS="--max-old-space-size=4096"
npm run build
```

### Deployed App Shows Blank Page

**Check**:
1. Browser console for errors
2. Network tab for 404s
3. Base path in vite.config.js
4. Verify dist/ folder deployed correctly

**Fix for GitHub Pages**:
```javascript
// vite.config.js
export default defineConfig({
  base: '/repo-name/', // Must match repo name
})
```

### CORS Errors

**Not an issue for this app!**
- We only call Webex APIs
- Webex APIs have proper CORS headers
- No backend means no CORS issues

---

## 🎉 Success! App is Live

### Share Your App

**Give users**:
- URL to your deployed app
- Instructions from QUICKSTART.md
- Link to create Webex bot

**Example**:
```
Try our Adaptive Card Builder!
🔗 https://card-builder.vercel.app

1. Get a Webex bot token: developer.webex.com
2. Add bot to a space
3. Build and post beautiful cards!
```

---

## 🔄 Updating Your App

### Rolling Out Updates

```bash
# 1. Make changes locally
# Edit files...

# 2. Test locally
npm run dev
# Test thoroughly!

# 3. Test production build
npm run build
npm run preview
# Test again!

# 4. Commit and push
git add .
git commit -m "Add new feature X"
git push origin main

# 5. Auto-deploys!
# Check deployment status on platform dashboard
# Test deployed version
```

### Rollback if Needed

**Vercel**:
- Go to Deployments
- Find previous working deployment
- Click "Promote to Production"

**Netlify**:
- Go to Deploys
- Find previous deployment
- Click "Publish deploy"

**GitHub Pages**:
```bash
git revert HEAD
git push origin main
npm run deploy
```

---

## 📞 Support & Maintenance

### Regular Checks

**Weekly**:
- [ ] Check for npm security alerts
- [ ] Monitor error rates (if using Sentry)
- [ ] Review user feedback

**Monthly**:
- [ ] Update dependencies
- [ ] Run security audit
- [ ] Review performance metrics
- [ ] Test on latest browsers

**Updates**:
```bash
# Check for updates
npm outdated

# Update all (test after!)
npm update

# Or update one by one
npm update react react-dom

# Test thoroughly after updates!
npm run dev
npm run build
npm run preview
```

---

## ✅ Deployment Complete!

Your Adaptive Card Builder is now live and ready for users! 🎉

**Quick Links**:
- 📱 Live App: [Your URL]
- 📖 User Guide: README.md
- 🔒 Security: SECURITY.md
- 🧪 Testing: TESTING_GUIDE.md

---

**Version**: 1.0  
**Last Updated**: December 2025  
**Platform**: Vercel / Netlify / GitHub Pages / Cloudflare Pages

