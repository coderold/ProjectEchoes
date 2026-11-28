# Developer Guide - Echoes of Bathala Website

Complete technical documentation for developers and production deployment guide.

---

## 📚 Table of Contents

1. [Quick Start](#quick-start)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Development](#development)
5. [Production Features](#production-features)
6. [Testing & Validation](#testing--validation)
7. [Deployment](#deployment)
8. [Customization](#customization)
9. [Troubleshooting](#troubleshooting)

---

## Quick Start

### Prerequisites
- Node.js 18+
- npm, yarn, or pnpm

### Installation & Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Build & Deploy

```bash
# Production build
npm run build

# Test production build locally
npm run start

# Deploy to Vercel
vercel --prod
```

---

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Animation library
- **Lucide React** - Icon library

---

## Project Structure

```
PitchDeck/
├── src/
│   ├── app/
│   │   ├── globals.css              # Global styles + accessibility
│   │   ├── layout.tsx               # Root layout with SEO metadata
│   │   ├── page.tsx                 # Home page (Hero + Team)
│   │   ├── loading.tsx              # Home loading state
│   │   ├── error.tsx                # Home error boundary
│   │   ├── not-found.tsx            # Custom 404 page
│   │   ├── sitemap.ts               # Dynamic XML sitemap
│   │   ├── opengraph-image.tsx      # OG image generator
│   │   └── pitch/
│   │       ├── page.tsx             # Full pitch deck
│   │       ├── loading.tsx          # Pitch loading state
│   │       └── error.tsx            # Pitch error boundary
│   └── components/
│       ├── Fireflies.tsx            # Animated background fireflies
│       ├── HomeNav.tsx              # Home navigation
│       ├── PitchNav.tsx             # Pitch deck navigation
│       ├── Footer.tsx               # Site footer
│       ├── StructuredData.tsx       # JSON-LD structured data
│       └── sections/                # Pitch deck sections
│           ├── Hero.tsx
│           ├── Problem.tsx
│           ├── Stack.tsx
│           ├── Game.tsx
│           ├── Competition.tsx
│           ├── Market.tsx
│           ├── Business.tsx
│           ├── Proof.tsx
│           ├── Financials.tsx
│           ├── Roadmap.tsx
│           ├── Team.tsx
│           └── EndCard.tsx
├── public/
│   ├── team/                        # Team member photos
│   ├── demos/                       # Unity Workbench demo GIFs
│   ├── favicon.svg                  # Animated SVG favicon
│   ├── og-image.png                 # Social media preview image
│   ├── manifest.json                # PWA manifest
│   └── robots.txt                   # Search engine crawler rules
├── .env.example                     # Environment variables template
├── tailwind.config.js               # Tailwind + Bathala theme
├── next.config.js                   # Next.js + image optimization
├── package.json                     # Dependencies
└── vercel.json                      # Deployment config + headers
```

---

## Development

### Available Scripts

```bash
npm run dev      # Start dev server (http://localhost:3000)
npm run build    # Create production build
npm run start    # Run production server locally
npm run lint     # Run ESLint
```

### Environment Variables

Create `.env.local` from `.env.example`:

```bash
# Site Configuration
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Contact Email (optional)
NEXT_PUBLIC_CONTACT_EMAIL=team@echoes.ph
```

---

## Production Features

The site includes enterprise-grade production features for investor presentations and public launch.

### ✅ SEO & Discoverability

**Files:**
- `public/robots.txt` - Search engine crawler instructions
- `src/app/sitemap.ts` - Dynamic XML sitemap
- `src/components/StructuredData.tsx` - JSON-LD schemas

**Features:**
- XML Sitemap at `/sitemap.xml`
- Robots.txt at `/robots.txt`
- Structured data: Organization, WebSite, SoftwareApplication schemas
- Canonical URLs
- Comprehensive meta tags

**Validation:**
- [Google Rich Results Test](https://search.google.com/test/rich-results)
- [Schema Markup Validator](https://validator.schema.org/)

---

### ✅ Social Media Optimization

**Features:**
- OpenGraph tags for Facebook, LinkedIn
- Twitter Card metadata
- Custom OG image (`public/og-image.png`)
- Proper descriptions and titles

**Test Social Previews:**
- [Twitter Card Validator](https://cards-dev.twitter.com/validator)
- [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/)
- [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)

---

### ✅ Error Handling & UX

**Files:**
- `src/app/not-found.tsx` - Custom 404 page
- `src/app/error.tsx` - Global error boundary
- `src/app/pitch/error.tsx` - Pitch-specific error boundary
- `src/app/loading.tsx` - Home loading state
- `src/app/pitch/loading.tsx` - Pitch loading state

**Features:**
- Branded "Lost in the Enchanted Forest" 404 page
- Graceful error recovery with "Try Again" functionality
- Smooth loading transitions
- Professional error messaging

---

### ✅ PWA (Progressive Web App)

**File:** `public/manifest.json`

**Features:**
- Installable on mobile devices
- Standalone display mode
- Proper theme colors (#6eb6a6)
- App icons configured

**Test:** Open on mobile → "Add to Home Screen"

---

### ✅ Accessibility

**Features:**
- Skip-to-content link (keyboard accessible)
- Enhanced focus indicators (teal outlines)
- Respects `prefers-reduced-motion`
- Proper ARIA labels on all icon buttons
- Screen reader friendly
- Keyboard navigable

**Standards:** WCAG 2.1 AA compliance

---

### ✅ Performance Optimization

**Features:**
- Next.js Image optimization (AVIF/WebP)
- Lazy loading for below-fold images
- Code splitting by route
- Gzip/Brotli compression
- Optimized bundle sizes

**Configuration:** `next.config.js`

---

## Testing & Validation

### Local Testing Checklist

```bash
# 1. Start dev server
npm run dev

# 2. Test all pages
✓ Home page (/) loads
✓ Pitch deck (/pitch) loads
✓ Navigation works
✓ Mobile responsive (resize browser)

# 3. Test production features
✓ Visit /test-404 → custom 404 page
✓ Throttle network → loading states appear
✓ Tab through site → focus indicators visible
✓ Check console → no errors

# 4. Build for production
npm run build

# Should succeed with no errors
```

---

### Production Testing (After Deployment)

#### 1. SEO Validation
```
✓ Visit /sitemap.xml
✓ Visit /robots.txt
✓ Visit /manifest.json
✓ Validate structured data (Google Rich Results Test)
```

#### 2. Social Media Previews
```
✓ Test Twitter card preview
✓ Test LinkedIn preview
✓ Test Facebook preview
```

#### 3. Lighthouse Audit

**How to Run:**
1. Open site in Chrome
2. F12 → Lighthouse tab
3. Select all categories
4. Click "Analyze page load"

**Target Scores:**
- Performance: 90+
- Accessibility: 95+
- Best Practices: 100
- SEO: 100

#### 4. Mobile Testing
```
✓ Test on actual mobile device
✓ "Add to Home Screen" works
✓ Theme color appears in status bar
✓ Touch interactions smooth
✓ Text readable without zoom
```

#### 5. Cross-Browser Testing
```
✓ Chrome (desktop & mobile)
✓ Firefox (desktop)
✓ Safari (desktop & iOS)
✓ Edge (desktop)
```

---

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy to production
vercel --prod
```

**Automatic Features:**
- HTTPS enabled
- CDN distribution
- Image optimization
- Analytics (built-in)
- Zero configuration

### Manual Deployment

```bash
# 1. Build
npm run build

# 2. Upload these folders/files:
- .next/
- public/
- package.json
- next.config.js

# 3. Install dependencies on server
npm install --production

# 4. Start production server
npm run start
```

---

## Customization

### Colors

Edit `tailwind.config.js`:

```js
bathala: {
  dark: '#0a0e1a',
  navy: '#1a1f3a',
  teal: '#6eb6a6',
  gold: '#d4a574',
  lightGold: '#f4d9a6',
  // ... customize colors
}
```

### Content

**Team Info:**
- Edit `src/components/sections/Team.tsx`
- Update `teamMembers` array

**Pitch Sections:**
- Each section: `src/components/sections/[Section].tsx`
- Modify text, icons, data as needed

**Metadata (SEO):**
- Edit `src/app/layout.tsx`
- Update title, description, OpenGraph tags

### Team Photos

```bash
# 1. Add photos to public/team/
# Example: mark.jpg, andrei.jpg, etc.

# 2. Update Team.tsx image URLs
image: '/team/mark.jpg'  # Instead of GitHub URL

# Recommended specs:
- Format: JPG or PNG
- Size: 800x800px (square)
- File size: < 500KB
```

### Demo GIFs

```bash
# 1. Add GIFs to public/demos/
# Example: quest-tool.gif, vfx-timeline.gif

# 2. Update Game.tsx to reference GIFs
# Replace placeholder divs with:
<Image src="/demos/quest-tool.gif" alt="..." fill />

# Recommended specs:
- Format: GIF (optimized)
- File size: < 2MB per GIF
```

---

## Troubleshooting

### Build Errors

**Error:** Module not found
```bash
# Solution
npm install
```

**Error:** Port 3000 already in use
```bash
# Solution: Use different port
npm run dev -- -p 3001
```

**Error:** Cannot export metadata from client component
```bash
# Solution: Remove 'use client' or move metadata to layout.tsx
```

---

### Image Loading Issues

**GitHub avatars not loading:**
1. Check `next.config.js` has `github.com` in `remotePatterns`
2. Verify internet connection
3. Check browser console for CORS errors

**Local images not loading:**
1. Ensure images are in `public/` folder
2. Use correct path: `/team/photo.jpg` (not `public/team/photo.jpg`)
3. Check file exists and has correct permissions

---

### Performance Issues

**Animations laggy:**
1. Check device capabilities
2. Verify `prefers-reduced-motion` not enabled
3. Reduce animation complexity if needed

**Slow page loads:**
1. Run Lighthouse audit
2. Check image sizes (should be < 500KB)
3. Verify network throttling not enabled
4. Check for console errors

---

### Lighthouse Low Scores

**Low Performance:**
- Usually hosting/network related
- Verify images are optimized
- Check for large bundle sizes
- Use Lighthouse suggestions

**Low Accessibility:**
- Verify all images have alt text
- Check ARIA labels on icon buttons
- Ensure proper heading hierarchy
- Test keyboard navigation

**Low SEO:**
- Verify meta tags in layout.tsx
- Check sitemap.xml loads
- Validate structured data

---

## Production Checklist

### Before Launch
```
✓ npm run build succeeds
✓ All pages load without errors
✓ Navigation works smoothly
✓ Mobile responsive (all breakpoints)
✓ No console errors
✓ Team photos added (or using GitHub)
✓ All content reviewed for accuracy
✓ Social preview images look good
```

### After Deployment
```
✓ /sitemap.xml accessible
✓ /robots.txt accessible
✓ /manifest.json accessible
✓ Structured data validates
✓ Social previews work (Twitter, LinkedIn, Facebook)
✓ Lighthouse audit 90+ all categories
✓ Mobile "Add to Home Screen" works
✓ Cross-browser testing complete
✓ No broken links
```

---

## Key Features Summary

| Feature | Status | Location |
|---------|--------|----------|
| SEO Sitemap | ✅ | `/sitemap.xml` |
| Robots.txt | ✅ | `/robots.txt` |
| Structured Data | ✅ | `StructuredData.tsx` |
| Social Cards | ✅ | OpenGraph/Twitter meta |
| Custom 404 | ✅ | `not-found.tsx` |
| Error Boundaries | ✅ | `error.tsx` files |
| Loading States | ✅ | `loading.tsx` files |
| PWA Manifest | ✅ | `/manifest.json` |
| Accessibility | ✅ | Skip links, ARIA, focus |
| Performance | ✅ | Image optimization |

---

## Need Help?

**Common Resources:**
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion API](https://www.framer.com/motion/)

**Testing Tools:**
- [Google Lighthouse](https://developers.google.com/web/tools/lighthouse)
- [Google Rich Results Test](https://search.google.com/test/rich-results)
- [Twitter Card Validator](https://cards-dev.twitter.com/validator)

**Team Contact:**
- Mark Joseph D. Amarille - Lead Systems Architect
- Andrei Dimasaka - Game Client Developer
- Ron Sherwin Bugarin - Backend & API Developer
- Matthew Molina - Lead Game Client Dev & UI/UX Designer

---

## License

- **Website Code:** Part of TECHNOPRENEURSHIP (BM2506) coursework
- **Core Stack:** MIT & Apache 2.0 (open-source)
- **Unity Workbench:** Commercial licenses

---

**Last Updated:** November 29, 2026  
**Status:** Production-Ready  
**Build Status:** ✅ Passing
