# How to Add Your Content - Step-by-Step Guide

This guide walks you through adding your team photos and demo GIFs to the pitch deck website.

## 🖼️ Part 1: Adding Team Photos

### Step 1: Prepare Your Photos

**Requirements:**
- Format: JPG or PNG
- Size: 800x800 pixels (square)
- File size: Under 500KB each
- Quality: Professional headshots recommended

**How to resize photos:**

**Option A: Online (easiest)**
1. Go to [iloveimg.com/resize-image](https://www.iloveimg.com/resize-image)
2. Upload your photo
3. Set dimensions to 800x800 pixels
4. Download resized image

**Option B: Photoshop**
1. Open image
2. Image → Image Size
3. Set width and height to 800px
4. Save for Web (File → Export → Save for Web)
5. Quality: 60-80%

**Option C: Windows Photos App**
1. Open image
2. Click "..." → Resize
3. Choose "Custom dimensions"
4. Set to 800x800
5. Save

### Step 2: Rename Your Photos

Rename your files to match these EXACT names:

```
mark.jpg       → Mark Joseph D. Amarille
andrei.jpg     → Andrei Dimasaka
ron.jpg        → Ron Sherwin Bugarin
matthew.jpg    → Matthew Molina
```

**Important:** 
- Use lowercase letters
- Use `.jpg` extension (not `.jpeg` or `.JPG`)
- Match the names exactly

### Step 3: Add Photos to Project

1. Open your project folder in File Explorer (Windows) or Finder (Mac)
2. Navigate to: `public/team/`
3. Copy your 4 renamed photos into this folder
4. Your folder should now look like:
   ```
   public/team/
   ├── .gitkeep
   ├── mark.jpg       ← Your photo
   ├── andrei.jpg     ← Your photo
   ├── ron.jpg        ← Your photo
   └── matthew.jpg    ← Your photo
   ```

### Step 4: Verify Photos Work

1. Make sure your dev server is running: `npm run dev`
2. Open http://localhost:3000 in browser
3. Scroll down to the Team section
4. Your photos should now appear instead of the placeholder icons
5. If not, check:
   - File names match exactly
   - Files are in the correct folder
   - Browser cache (press Ctrl+Shift+R to hard refresh)

---

## 🎬 Part 2: Adding Demo GIFs

### Step 1: Record Your Demos

**What to record:**
1. **Quest Tool Demo** - Show quest flow editor in action
2. **VFX Timeline Demo** - Show particle/effect sequencing
3. **Collision Authoring Demo** - Show collision box assignment

**Recording tips:**
- Keep recordings 5-10 seconds
- Show the most impressive features
- Record at 1920x1080 resolution or lower
- Use OBS Studio, ShareX, or screen recording software

### Step 2: Convert to Optimized GIF

**Option A: Online (easiest)**
1. Go to [ezgif.com/video-to-gif](https://ezgif.com/video-to-gif)
2. Upload your video
3. Click "Convert to GIF"
4. Click "Optimize" on the result
5. Set compression level to get under 2MB
6. Download optimized GIF

**Option B: Photoshop**
1. File → Import → Video Frames to Layers
2. File → Export → Save for Web (Legacy)
3. Format: GIF
4. Colors: 128 or 256
5. Lossy: 10-20
6. Save and check file size

**Option C: GIMP (Free)**
1. Open video file
2. Filters → Animation → Optimize (for GIF)
3. File → Export As
4. Choose .gif format
5. Enable animation
6. Save

### Step 3: Rename Your GIFs

Rename to these EXACT names:

```
quest-tool.gif           → Quest design tool demo
vfx-timeline.gif         → VFX timeline editor demo
collision-authoring.gif  → Collision authoring demo
```

### Step 4: Add GIFs to Project

1. Navigate to: `public/demos/`
2. Copy your 3 renamed GIFs into this folder
3. Your folder should look like:
   ```
   public/demos/
   ├── .gitkeep
   ├── quest-tool.gif           ← Your GIF
   ├── vfx-timeline.gif         ← Your GIF
   └── collision-authoring.gif  ← Your GIF
   ```

### Step 5: Update Game.tsx to Display GIFs

**Current code** (Game.tsx around line 60):
```tsx
<div className="aspect-video bg-bathala-void/50 flex items-center justify-center border-b border-bathala-gold/20">
  <div className="text-center p-6">
    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-bathala-gold/10 flex items-center justify-center">
      <Wrench className="w-8 h-8 text-bathala-gold" />
    </div>
    <p className="text-bathala-light/60 text-sm">
      [GIF Demo Placeholder]
    </p>
  </div>
</div>
```

**Replace with:**
```tsx
<div className="aspect-video bg-bathala-void/50 overflow-hidden border-b border-bathala-gold/20">
  <img 
    src={`/demos/${demo.gif}`}
    alt={`${demo.title} demonstration`}
    className="w-full h-full object-cover"
  />
</div>
```

**And update the demoPlaceholders array** (Game.tsx around line 10):
```tsx
const demoPlaceholders = [
  {
    title: 'Quest Design Tool',
    description: 'Visual quest flow editor with branching dialogues',
    gif: 'quest-tool.gif',  // Add this line
  },
  {
    title: 'VFX Timeline Editor',
    description: 'Real-time particle and effect sequencing',
    gif: 'vfx-timeline.gif',  // Add this line
  },
  {
    title: 'Collision Authoring',
    description: 'Physics collision box assignment to character armatures',
    gif: 'collision-authoring.gif',  // Add this line
  },
];
```

### Step 6: Verify GIFs Work

1. Save the Game.tsx file
2. Browser should auto-reload
3. Scroll to Game section
4. Your GIFs should now be playing
5. If not, check:
   - File names match exactly
   - Files are in correct folder
   - Code changes were saved
   - Browser cache (Ctrl+Shift+R)

---

## ✏️ Part 3: Updating Team Information

### Step 1: Open Team.tsx

Navigate to: `src/components/sections/Team.tsx`

### Step 2: Find the teamMembers Array

Look for this code (around line 8):
```tsx
const teamMembers = [
  {
    name: 'Mark Joseph D. Amarille',
    role: 'Technical Lead',
    bio: 'Specialized in multiplayer architecture and high-performance C# systems.',
    image: '/team/mark.jpg',
    github: '#',
    linkedin: '#',
    email: 'mark@echoes.ph',
  },
  // ... more members
];
```

### Step 3: Update Each Member

**What to customize:**
- `role` - Their actual role/title
- `bio` - Short description (1-2 sentences)
- `github` - Full GitHub URL (e.g., `https://github.com/username`)
- `linkedin` - Full LinkedIn URL
- `email` - Real email address

**Example:**
```tsx
{
  name: 'Mark Joseph D. Amarille',
  role: 'Lead Developer & System Architect',  // ← Customize
  bio: 'Expert in distributed systems with 5+ years building multiplayer infrastructure. Specialized in C# and .NET performance optimization.',  // ← Customize
  image: '/team/mark.jpg',  // ← Don't change this
  github: 'https://github.com/markjoseph',  // ← Real URL
  linkedin: 'https://linkedin.com/in/markjoseph',  // ← Real URL
  email: 'mark.amarille@example.com',  // ← Real email
},
```

### Step 4: Save and Verify

1. Save the file
2. Check the Team section in browser
3. Verify all info displays correctly

---

## 🎨 Part 4: Optional Customizations

### Change Colors

Edit `tailwind.config.js`:
```js
bathala: {
  dark: '#0a0e1a',      // ← Change these hex codes
  navy: '#1a1f3a',
  gold: '#d4a574',
  // etc...
}
```

### Change Number of Fireflies

Edit `src/components/Fireflies.tsx`:
```tsx
{Array.from({ length: 20 }).map((_, i) => (
                        // ↑ Change this number
  <div key={i} className="firefly" />
))}
```

### Change Fonts

Edit `src/app/globals.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=YourFont&display=swap');

:root {
  --font-display: 'YourFont', serif;  // ← Change font name
  --font-body: 'Inter', sans-serif;
}
```

---

## ✅ Verification Checklist

After adding all content, verify:

**Team Photos:**
- [ ] All 4 photos appear on Team section
- [ ] Photos are clear and not pixelated
- [ ] Photos load quickly (< 500KB each)
- [ ] No broken image icons

**Demo GIFs:**
- [ ] All 3 GIFs play automatically
- [ ] GIFs loop smoothly
- [ ] GIFs are not too large (causing slow load)
- [ ] GIFs demonstrate features clearly

**Team Info:**
- [ ] All names are spelled correctly
- [ ] Roles are accurate
- [ ] Bios are professional and concise
- [ ] Social links work (open in new tab)
- [ ] Email links open email client

**Overall:**
- [ ] No console errors (F12 → Console)
- [ ] Site loads in < 3 seconds
- [ ] All animations work smoothly
- [ ] Mobile version looks good
- [ ] Ready for presentation!

---

## 🆘 Troubleshooting

### Team photos not showing

**Problem:** Placeholder icons still visible

**Solutions:**
1. Check file names match exactly (lowercase, .jpg)
2. Verify files are in `public/team/` folder
3. Hard refresh browser: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
4. Clear browser cache
5. Restart dev server

### GIFs not playing

**Problem:** Placeholder text still showing or GIFs don't play

**Solutions:**
1. Verify file names match exactly
2. Check files are in `public/demos/` folder
3. Confirm you updated Game.tsx code
4. Restart dev server
5. Try different browser

### File too large

**Problem:** "File size exceeds limit" or slow loading

**Solutions:**
1. Compress images at [tinypng.com](https://tinypng.com)
2. Reduce GIF frame count
3. Lower GIF color palette (128 colors)
4. Use [ezgif.com/optimize](https://ezgif.com/optimize) for GIFs

### Photos look distorted

**Problem:** Photos are stretched or squished

**Solutions:**
1. Ensure photos are exactly square (800x800px)
2. Crop photo to square before resizing
3. Use proper aspect ratio tool

---

## 📞 Need More Help?

1. Check `SETUP.md` for detailed setup instructions
2. Review `QUICK_REFERENCE.md` for quick tips
3. See `LAUNCH_CHECKLIST.md` for pre-launch verification
4. Check browser console for specific error messages
5. Google the error message
6. Ask a team member

---

## 🎉 Once Everything is Added

**You're ready to:**
1. ✅ Build for production: `npm run build`
2. ✅ Deploy to hosting: `vercel` or `netlify deploy`
3. ✅ Share with investors
4. ✅ Crush your presentation! 🚀

---

**Good luck!** Your pitch deck website will look amazing with your content!
