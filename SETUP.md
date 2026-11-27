# Setup Guide - Echoes of Bathala Pitch Deck Website

## Quick Start

### Step 1: Install Node.js

If you don't have Node.js installed:
1. Download from [nodejs.org](https://nodejs.org/)
2. Install version 18 or higher
3. Verify installation: `node --version`

### Step 2: Install Dependencies

Open a terminal in this directory and run ONE of these commands:

```bash
npm install
# or if you have pnpm
pnpm install
# or if you have yarn
yarn install
```

### Step 3: Run Development Server

```bash
npm run dev
# or
pnpm dev
# or  
yarn dev
```

### Step 4: Open in Browser

Navigate to [http://localhost:3000](http://localhost:3000)

You should see the pitch deck website with animated fireflies!

## Adding Your Content

### 1. Add Team Photos

Create these files in `public/team/`:
- `public/team/mark.jpg`
- `public/team/andrei.jpg`
- `public/team/ron.jpg`
- `public/team/matthew.jpg`

**Photo Requirements:**
- Square aspect ratio (800x800px recommended)
- JPG or PNG format
- Under 500KB each
- Professional headshots work best

### 2. Update Team Info

Edit `src/components/sections/Team.tsx` to update:
- Roles and titles
- Bios
- Social media links (GitHub, LinkedIn)
- Email addresses

Find this section:
```typescript
const teamMembers = [
  {
    name: 'Mark Joseph D. Amarille',
    role: 'Technical Lead', // <- Edit here
    bio: 'Specialized in multiplayer architecture...', // <- Edit here
    // ... etc
  },
  // ...
]
```

### 3. Add Unity Workbench Demo GIFs

Create these files in `public/demos/`:
- `public/demos/quest-tool.gif`
- `public/demos/vfx-timeline.gif`
- `public/demos/collision-authoring.gif`

**GIF Requirements:**
- Max width: 1920px
- Optimized for web (< 2MB each)
- 5-10 seconds loop recommended
- Use tools like [ezgif.com](https://ezgif.com) to optimize

Then update `src/components/sections/Game.tsx`:

```typescript
// Replace the placeholder div with actual images
<div className="aspect-video bg-bathala-void/50">
  <Image 
    src="/demos/quest-tool.gif" 
    alt="Quest Tool Demo"
    width={800}
    height={450}
    unoptimized // Important for GIFs
  />
</div>
```

## Customization Guide

### Change Colors

Edit `tailwind.config.js`:

```js
bathala: {
  dark: '#0a0e1a',      // Main background
  navy: '#1a1f3a',      // Section backgrounds
  gold: '#d4a574',      // Accent color
  lightGold: '#f4d9a6', // Light accent
  // ... etc
}
```

### Adjust Firefly Count

Edit `src/components/Fireflies.tsx`:

```typescript
{Array.from({ length: 20 }).map((_, i) => ( // <- Change 20 to any number
  <div key={i} className="firefly" />
))}
```

### Modify Sections

Each section is a separate component in `src/components/sections/`

To edit content, open the relevant file:
- `Hero.tsx` - Landing section
- `Problem.tsx` - Problem statement
- `Stack.tsx` - Technology stack
- `Game.tsx` - Game details & demos
- etc.

### Change Fonts

Edit `src/app/globals.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=YourFont:wght@400;700&display=swap');

:root {
  --font-display: 'YourFont', serif;
  --font-body: 'AnotherFont', sans-serif;
}
```

## Building for Production

### Build Static Site

```bash
npm run build
npm run start
```

### Deploy to Vercel (Recommended)

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow prompts
4. Done! Your site is live

### Deploy to Netlify

1. Install Netlify CLI: `npm i -g netlify-cli`
2. Run: `netlify deploy --prod`
3. Follow prompts

### Deploy to GitHub Pages

1. Update `next.config.ts`:
```typescript
const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/your-repo-name',
  images: {
    unoptimized: true,
  },
};
```

2. Build: `npm run build`
3. Deploy the `out/` folder

## Troubleshooting

### Port 3000 already in use

```bash
# Kill the process on port 3000
npx kill-port 3000

# Or use a different port
npm run dev -- -p 3001
```

### Fireflies not showing

Check browser console for errors. Make sure JavaScript is enabled.

### Images not loading

1. Verify files exist in correct directories
2. Check file names match exactly (case-sensitive)
3. Clear browser cache

### Build errors

```bash
# Clean install
rm -rf node_modules .next
npm install
npm run build
```

## Development Tips

### Hot Reload

The dev server automatically reloads when you save files. No need to refresh!

### Component Structure

```
src/components/
├── Fireflies.tsx      # Animated background particles
├── Navigation.tsx     # Top nav bar with smooth scroll
├── Footer.tsx         # Bottom footer
└── sections/          # Main content sections
    ├── Hero.tsx       # Each section is self-contained
    ├── Problem.tsx    # and can be edited independently
    └── ...
```

### Styling Approach

- Tailwind CSS utility classes for most styling
- Custom animations in `tailwind.config.js`
- Global styles in `globals.css`
- Component-specific styles inline with Tailwind

### Animation System

Using Framer Motion for scroll-triggered animations:

```typescript
<motion.div
  initial={{ opacity: 0, y: 30 }}  // Start state
  whileInView={{ opacity: 1, y: 0 }} // End state when in view
  transition={{ duration: 0.6 }}     // Animation timing
  viewport={{ once: true }}          // Animate only once
>
  Content
</motion.div>
```

## Need Help?

- Check the [Next.js Documentation](https://nextjs.org/docs)
- Review [Tailwind CSS Docs](https://tailwindcss.com/docs)
- See [Framer Motion Docs](https://www.framer.com/motion/)

## Project Checklist

- [ ] Install Node.js
- [ ] Run `npm install`
- [ ] Run `npm run dev`
- [ ] Add team photos to `public/team/`
- [ ] Update team info in `Team.tsx`
- [ ] Add demo GIFs to `public/demos/`
- [ ] Update `Game.tsx` to show GIFs
- [ ] Customize colors if desired
- [ ] Test on mobile devices
- [ ] Build for production
- [ ] Deploy to hosting platform

---

Good luck with your pitch! 🚀
