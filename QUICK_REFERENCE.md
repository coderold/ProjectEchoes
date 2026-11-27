# Quick Reference - Echoes of Bathala Pitch Deck

## 🚀 Commands

```bash
# Development
npm run dev          # Start dev server on http://localhost:3000
npm run build        # Build for production
npm run start        # Run production build locally
npm run lint         # Check for code issues

# Install
npm install          # Install dependencies
```

## 📁 File Locations

### Content to Edit

| What | File | Line |
|------|------|------|
| Team names & bios | `src/components/sections/Team.tsx` | 8-43 |
| Team photos | `public/team/` | - |
| Demo GIFs | `public/demos/` | - |
| Hero tagline | `src/components/sections/Hero.tsx` | 36-42 |
| Problem points | `src/components/sections/Problem.tsx` | 7-37 |
| Financial numbers | `src/components/sections/Financials.tsx` | 60-90 |
| Roadmap dates | `src/components/sections/Roadmap.tsx` | 6-12 |
| Footer text | `src/components/Footer.tsx` | 11-15 |

### Styling

| What | File |
|------|------|
| Colors | `tailwind.config.js` |
| Fonts | `src/app/globals.css` |
| Animations | `tailwind.config.js` → keyframes |
| Firefly count | `src/components/Fireflies.tsx` |

## 🎨 Color Palette

```css
Dark Background:  #0a0e1a
Navy Background:  #1a1f3a
Void Background:  #1e1534
Gold Accent:      #d4a574
Light Gold:       #f4d9a6
Text Light:       #e8d5b5
```

## 📐 Image Specs

### Team Photos
- **Size:** 800x800px (square)
- **Format:** JPG or PNG
- **Max file size:** 500KB each
- **Naming:** `mark.jpg`, `andrei.jpg`, `ron.jpg`, `matthew.jpg`
- **Location:** `public/team/`

### Demo GIFs
- **Max width:** 1920px
- **Format:** Optimized GIF
- **Max file size:** 2MB each
- **Naming:** `quest-tool.gif`, `vfx-timeline.gif`, `collision-authoring.gif`
- **Location:** `public/demos/`

## 🔧 Common Customizations

### Change Firefly Animation Speed

**File:** `tailwind.config.js`
```js
firefly: {
  '0%, 100%': { /* ... */ },
  '50%': { /* ... */ },
}, // Change timing here: 'firefly 3s' -> 'firefly 5s' in globals.css
```

### Change Section Background

**File:** Each section file (e.g., `Problem.tsx`)
```tsx
<section id="problem" className="relative bg-bathala-dark">
                                            // ^ Change to bg-bathala-navy, etc.
```

### Add More Team Members

**File:** `src/components/sections/Team.tsx`
```typescript
const teamMembers = [
  // ... existing members
  {
    name: 'New Member',
    role: 'Position',
    bio: 'Description',
    image: '/team/newmember.jpg',
    github: '#',
    linkedin: '#',
    email: 'email@echoes.ph',
  },
];
```

### Change Navigation Links

**File:** `src/components/Navigation.tsx`
```typescript
const navItems = [
  { label: 'Problem', href: '#problem' },
  // Add or remove items here
];
```

## 🎯 Section IDs (for navigation)

| Section | ID | URL |
|---------|-----|-----|
| Hero | `#hero` | `/#hero` |
| Problem | `#problem` | `/#problem` |
| Stack | `#stack` | `/#stack` |
| Game | `#game` | `/#game` |
| Competition | `#competition` | `/#competition` |
| Market | `#market` | `/#market` |
| Business | `#business` | `/#business` |
| Proof | `#proof` | `/#proof` |
| Financials | `#financials` | `/#financials` |
| Roadmap | `#roadmap` | `/#roadmap` |
| Team | `#team` | `/#team` |

## 📱 Responsive Breakpoints

```
sm:  640px   (Tablets portrait)
md:  768px   (Tablets landscape)
lg:  1024px  (Laptops)
xl:  1280px  (Desktops)
2xl: 1536px  (Large desktops)
```

## 🐛 Quick Fixes

### Fireflies not appearing
Check: JavaScript enabled, no console errors

### Team photos not showing
1. Verify files in `public/team/`
2. Check exact filenames (case-sensitive)
3. Clear cache: `Ctrl+Shift+R` or `Cmd+Shift+R`

### Smooth scroll not working
Check: Browser supports `scroll-behavior: smooth`

### Build fails
```bash
rm -rf node_modules .next
npm install
npm run build
```

## 🌐 Deployment

### Vercel (Easiest)
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm i -g netlify-cli
netlify deploy --prod
```

### Manual Static Export
```bash
npm run build
# Deploy the .next folder to your host
```

## 📊 Performance Tips

1. **Optimize images** before adding to `public/`
2. **Keep GIFs under 2MB** using [ezgif.com](https://ezgif.com)
3. **Test on mobile** using Chrome DevTools
4. **Check Lighthouse score** in Chrome DevTools → Lighthouse

## 🎓 Learning Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [React Docs](https://react.dev)

## 📞 Support

If you encounter issues:
1. Check this reference guide
2. Review `SETUP.md`
3. Check browser console for errors
4. Google the error message
5. Ask in team chat

---

**Good luck with the pitch!** 🎉
