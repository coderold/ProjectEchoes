# Testing Guide - Production Features

Quick guide to test all the new production-ready features.

## 🧪 Local Testing (Before Deployment)

### 1. Start Development Server
```bash
npm run dev
```
Open http://localhost:3000

### 2. Test Navigation
- [ ] Click through all sections on home page
- [ ] Navigate to `/pitch` page
- [ ] Use back button to return home
- [ ] Test mobile menu (resize browser < 768px)

### 3. Test New Features

#### Loading States
- [ ] Open DevTools (F12) → Network tab
- [ ] Set throttling to "Slow 3G"
- [ ] Navigate between `/` and `/pitch`
- [ ] Should see branded loading screens

#### 404 Page
- [ ] Visit http://localhost:3000/test-404
- [ ] Should see "Lost in the Enchanted Forest" page
- [ ] Click "Return Home" - should work
- [ ] Click "View Pitch Deck" - should work

#### Error Boundaries
To test error handling (temporarily):
1. Open any section component (e.g., `Hero.tsx`)
2. Add `throw new Error('Test error');` at the top
3. Reload page - should see error page
4. Click "Try Again" - should recover
5. Remove the error line

#### Skip-to-Content (Accessibility)
- [ ] Press Tab immediately when page loads
- [ ] "Skip to content" link should appear at top
- [ ] Press Enter - should jump to main content

#### Keyboard Navigation
- [ ] Press Tab to navigate through all interactive elements
- [ ] Focus indicators should be clearly visible (teal outline)
- [ ] All buttons and links should be reachable

#### Reduced Motion
- [ ] Open OS settings and enable "Reduce motion"
- [ ] Reload website
- [ ] Animations should be minimal/instant
- [ ] Turn off "Reduce motion" to restore animations

---

## 🌐 Production Testing (After Deployment)

### 1. SEO Files
Test these URLs after deploying to Vercel:

```
https://project-echoes.vercel.app/sitemap.xml
https://project-echoes.vercel.app/robots.txt
https://project-echoes.vercel.app/manifest.json
```

All should load without errors.

### 2. Structured Data Validation
1. Visit your deployed site
2. Right-click → View Page Source
3. Search for `"@context": "https://schema.org"`
4. Should see 3 JSON-LD scripts (Organization, WebSite, SoftwareApplication)

**Validator Tools:**
- [Google Rich Results Test](https://search.google.com/test/rich-results)
- [Schema Markup Validator](https://validator.schema.org/)

Paste your URL and validate.

### 3. Social Media Preview Testing

#### Twitter Card
1. Go to [Twitter Card Validator](https://cards-dev.twitter.com/validator)
2. Enter your URL: `https://project-echoes.vercel.app`
3. Should show:
   - Title: "Echoes of Bathala - Vertical Multiplayer Stack"
   - Description: "Eliminating Multiplayer R&D Risk..."
   - Image: Your OG image

#### LinkedIn
1. Go to [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/)
2. Enter your URL
3. Check preview card appearance

#### Facebook
1. Go to [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)
2. Enter your URL
3. Check preview and scrape info

### 4. Lighthouse Audit

**How to Run:**
1. Open site in Chrome
2. Press F12 (DevTools)
3. Go to "Lighthouse" tab
4. Select all categories
5. Click "Analyze page load"

**Target Scores:**
- Performance: 90+
- Accessibility: 95+
- Best Practices: 100
- SEO: 100

**Common Issues:**
- Low Performance: Usually hosting/network related
- Accessibility: Check alt text, ARIA labels
- SEO: Verify meta tags and structured data

### 5. Mobile Testing

#### PWA Install
1. Open site on mobile device (Chrome/Safari)
2. Look for "Add to Home Screen" prompt
3. Install the app
4. Open from home screen - should open in standalone mode
5. Check theme color in status bar (teal: #6eb6a6)

#### Responsive Design
Test on these sizes:
- [ ] Phone: 375px width (iPhone SE)
- [ ] Phone: 414px width (iPhone Pro Max)
- [ ] Tablet: 768px width (iPad)
- [ ] Tablet: 1024px width (iPad Pro)
- [ ] Desktop: 1440px+ (Full HD)

### 6. Cross-Browser Testing

Test on:
- [ ] **Chrome** (Desktop & Mobile)
  - Latest version
  - Test all features

- [ ] **Firefox** (Desktop)
  - Latest version
  - Verify animations work

- [ ] **Safari** (Desktop & iPhone)
  - Verify iOS compatibility
  - Test touch interactions

- [ ] **Edge** (Desktop)
  - Latest Chromium version
  - Quick sanity check

### 7. Performance Monitoring

After deployment, monitor:
1. **Vercel Analytics** (if enabled)
   - Page views
   - Visitor count
   - Top pages

2. **Core Web Vitals**
   - LCP (Largest Contentful Paint): < 2.5s
   - FID (First Input Delay): < 100ms
   - CLS (Cumulative Layout Shift): < 0.1

---

## 🐛 Common Issues & Fixes

### Issue: 404 Page Not Showing
**Fix:** Make sure `src/app/not-found.tsx` exists and was deployed

### Issue: Loading States Flash Too Fast
**Fix:** This is good! It means your site is fast. Only visible on slow networks.

### Issue: Social Preview Not Updating
**Fix:** 
1. Clear social media cache
2. Twitter: Use Card Validator "Preview" button
3. Facebook: Use "Scrape Again" button
4. LinkedIn: Wait 24 hours or use Post Inspector

### Issue: Sitemap Not Found
**Fix:** 
1. Check `src/app/sitemap.ts` exists
2. Rebuild project: `npm run build`
3. Verify in `.next/server/app/sitemap.xml`

### Issue: Lighthouse Low Performance Score
**Possible Causes:**
- Slow network/hosting
- Large images not optimized
- Too many animations
- Third-party scripts

**Solutions:**
- Vercel's CDN should help
- Images already optimized with Next.js Image
- Animations respect reduced motion
- No third-party tracking scripts

### Issue: PWA Not Installable
**Check:**
- [ ] `manifest.json` is accessible at `/manifest.json`
- [ ] Site is served over HTTPS (Vercel does this automatically)
- [ ] Icons are properly configured

---

## ✅ Quick Checklist

Print this and check off as you test:

### Before Deployment
- [ ] `npm run build` succeeds
- [ ] All pages load locally
- [ ] Navigation works
- [ ] Loading states appear (throttled network)
- [ ] 404 page works
- [ ] Error boundaries catch errors
- [ ] Keyboard navigation works
- [ ] Focus indicators visible

### After Deployment
- [ ] Live site loads
- [ ] `/sitemap.xml` accessible
- [ ] `/robots.txt` accessible
- [ ] `/manifest.json` accessible
- [ ] Structured data validates (Google test)
- [ ] Twitter card preview looks good
- [ ] LinkedIn preview looks good
- [ ] Lighthouse audit 90+ (all categories)
- [ ] Mobile "Add to Home Screen" works
- [ ] Cross-browser testing complete

---

## 🎯 Final Validation

Before presenting to investors or going public:

**The Big 5:**
1. ✅ Site loads fast (< 3 seconds)
2. ✅ Looks professional on mobile and desktop
3. ✅ All links work (no broken links)
4. ✅ Social sharing shows proper preview
5. ✅ No console errors (check DevTools)

**Bonus Points:**
- Lighthouse score 95+ across all categories
- Installable as PWA on mobile
- Perfect keyboard navigation
- Beautiful social media cards

---

**Happy Testing!** 🧪

If everything checks out, you're ready to wow investors and launch to the public! 🚀
