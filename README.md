# Echoes of Bathala - Pitch Deck Website

A stunning, interactive pitch deck website for the Echoes of Bathala venture concept pitch. Built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- 🎨 **Philippine Mythology-Inspired Design** - Dark theme with gold accents and whimsical firefly animations
- ✨ **Smooth Animations** - Framer Motion powered scroll-reveal animations
- 📱 **Fully Responsive** - Optimized for all devices from mobile to desktop
- 🚀 **Performance Optimized** - Built with Next.js 14 for blazing-fast performance
- 🎯 **10 Comprehensive Sections** - Complete pitch deck coverage from problem to team

## Sections

1. **Hero** - Main landing with animated title and CTA
2. **Problem** - Why indie multiplayer ventures fail
3. **Stack** - The vertical multiplayer stack technology
4. **Game** - Echoes of Bathala flagship game details with Unity Workbench demo placeholders
5. **Competition** - Competitive analysis vs SpatialOS and Photon
6. **Market** - TAM/SAM/SOM market opportunity
7. **Business Model** - Two-stage open-core monetization
8. **Proof** - Technical feasibility and benchmarks
9. **Financials** - 3-year pro-forma and unit economics
10. **Team** - 4 team member profiles with image placeholders
11. **Footer** - Contact and social links

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Clone the repository
```bash
git clone <your-repo-url>
cd PitchDeck
```

2. Install dependencies
```bash
npm install
# or
pnpm install
# or
yarn install
```

3. Run the development server
```bash
npm run dev
# or
pnpm dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Adding Team Photos

Replace the placeholder images in `public/team/` directory:
- `mark.jpg` - Mark Joseph D. Amarille
- `andrei.jpg` - Andrei Dimasaka
- `ron.jpg` - Ron Sherwin Bugarin
- `matthew.jpg` - Matthew Molina

Recommended image specs:
- Format: JPG or PNG
- Size: 800x800px (square)
- File size: < 500KB

## Adding Unity Workbench Demo GIFs

Add demo GIFs to `public/demos/` directory:
- `quest-tool.gif` - Quest design tool demo
- `vfx-timeline.gif` - VFX timeline editor demo
- `collision-authoring.gif` - Collision box authoring demo

Then update the `Game.tsx` component to reference these files.

## Customization

### Colors

Edit `tailwind.config.js` to modify the color palette:
```js
bathala: {
  dark: '#0a0e1a',
  navy: '#1a1f3a',
  blue: '#2a3f5f',
  gold: '#d4a574',
  lightGold: '#f4d9a6',
  void: '#1e1534',
  light: '#e8d5b5',
}
```

### Fonts

The site uses:
- **Cinzel** - Display font (headings)
- **Inter** - Body font (text)

Change fonts in `src/app/globals.css`.

### Animation Speed

Adjust animation durations in component files or in `tailwind.config.js` keyframes.

## Build for Production

```bash
npm run build
npm run start
```

## Deployment

### Vercel (Recommended)
```bash
vercel
```

### Netlify
```bash
netlify deploy --prod
```

### Static Export
```bash
npm run build
# Output in .next folder
```

## Project Structure

```
PitchDeck/
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── components/
│       ├── Fireflies.tsx
│       ├── Navigation.tsx
│       ├── Footer.tsx
│       └── sections/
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
│           └── Team.tsx
├── public/
│   ├── team/          # Team member photos
│   └── demos/         # Unity Workbench demo GIFs
├── tailwind.config.js
├── next.config.ts
└── package.json
```

## Technologies

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons

## License

This project is part of the TECHNOPRENEURSHIP (BM2506) course.

## Team

- Mark Joseph D. Amarille
- Andrei Dimasaka  
- Ron Sherwin Bugarin
- Matthew Molina

---

**November 26, 2026**
