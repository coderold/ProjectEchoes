# 🚀 START HERE - Echoes of Bathala Pitch Deck

Welcome! Your complete pitch deck website has been created. This guide will get you up and running in 15 minutes.

## 📋 What You Have

A fully functional, animated pitch deck website featuring:
- ✨ 20 floating firefly animations (Philippine mythology theme)
- 📱 Fully responsive design (mobile, tablet, desktop)
- 🎨 Professional dark theme with gold accents
- 🎯 10 comprehensive sections matching your PDF
- 👥 Team section with photo placeholders (4 members)
- 🎬 Unity Workbench demo placeholders (3 GIFs)
- 🚀 Ready to deploy to web hosting

## ⚡ Quick Start (5 minutes)

### 1. Install Node.js
Download from [nodejs.org](https://nodejs.org/) (version 18 or higher)

### 2. Open Terminal
- **Windows:** Press `Win + R`, type `cmd`, press Enter
- **Mac:** Press `Cmd + Space`, type `terminal`, press Enter

### 3. Navigate to Project
```bash
cd path/to/PitchDeck
```

### 4. Install & Run
```bash
npm install
npm run dev
```

### 5. Open Browser
Go to: **http://localhost:3000**

**🎉 You should see your pitch deck with animated fireflies!**

## 📸 Add Your Content (10 minutes)

### Team Photos (Priority 1)
1. Prepare 4 square photos (800x800px, JPG)
2. Rename them:
   - `mark.jpg` - Mark Joseph D. Amarille
   - `andrei.jpg` - Andrei Dimasaka
   - `ron.jpg` - Ron Sherwin Bugarin
   - `matthew.jpg` - Matthew Molina
3. Put in folder: `public/team/`
4. Refresh browser to see them

### Demo GIFs (Priority 2)
1. Create 3 short demo GIFs (< 2MB each)
2. Rename them:
   - `quest-tool.gif`
   - `vfx-timeline.gif`
   - `collision-authoring.gif`
3. Put in folder: `public/demos/`
4. Update `Game.tsx` (see HOW_TO_ADD_CONTENT.md)

## 📚 Documentation Guide

| File | Purpose | When to Read |
|------|---------|--------------|
| **START_HERE.md** | Quick start guide | ← You are here! |
| **SETUP.md** | Detailed setup & customization | Setting up for first time |
| **HOW_TO_ADD_CONTENT.md** | Step-by-step photo/GIF guide | Adding your content |
| **QUICK_REFERENCE.md** | Quick tips & common tasks | During development |
| **LAUNCH_CHECKLIST.md** | Pre-launch verification | Before deploying/presenting |
| **PROJECT_SUMMARY.md** | Complete project overview | Understanding the project |
| **PROJECT_STRUCTURE.txt** | Visual project structure | Understanding file organization |
| **README.md** | Project overview | First-time overview |

## 🎯 Your Next Steps

### Today (Must Do)
1. ✅ Install Node.js
2. ✅ Run `npm install`
3. ✅ Run `npm run dev`
4. ✅ Verify site works in browser

### This Week (High Priority)
5. ✅ Add all 4 team photos
6. ✅ Add all 3 demo GIFs
7. ✅ Update team member info (bio, links)
8. ✅ Test on mobile device
9. ✅ Deploy to hosting (Vercel/Netlify)

### Before Presentation (Must Complete)
10. ✅ Practice navigating the site
11. ✅ Verify everything loads
12. ✅ Have backup plan ready
13. ✅ Test at venue (if possible)

## 🗂️ Project Structure Overview

```
PitchDeck/
├── 📁 src/
│   ├── app/
│   │   ├── globals.css         ← Styles & animations
│   │   └── page.tsx            ← Main page
│   └── components/
│       ├── Fireflies.tsx       ← Firefly animation
│       ├── Navigation.tsx      ← Top nav bar
│       └── sections/           ← 10 pitch sections
│           ├── Hero.tsx
│           ├── Problem.tsx
│           ├── Stack.tsx
│           ├── Game.tsx        ← Contains demo GIF placeholders
│           ├── Competition.tsx
│           ├── Market.tsx
│           ├── Business.tsx
│           ├── Proof.tsx
│           ├── Financials.tsx
│           ├── Roadmap.tsx
│           └── Team.tsx        ← Contains team photo placeholders
│
├── 📁 public/
│   ├── team/                   ← PUT YOUR PHOTOS HERE
│   │   ├── mark.jpg           ⬅️ ADD THIS
│   │   ├── andrei.jpg         ⬅️ ADD THIS
│   │   ├── ron.jpg            ⬅️ ADD THIS
│   │   └── matthew.jpg        ⬅️ ADD THIS
│   │
│   └── demos/                  ← PUT YOUR GIFS HERE
│       ├── quest-tool.gif     ⬅️ ADD THIS
│       ├── vfx-timeline.gif   ⬅️ ADD THIS
│       └── collision-authoring.gif ⬅️ ADD THIS
│
└── 📄 Documentation files (what you're reading now)
```

## 🎨 What Makes This Special

Your pitch deck website features:

**Design:**
- Philippine mythology-inspired aesthetic
- Animated fireflies representing "anito" spirits
- Dark theme with gold accents (pre-colonial artifact colors)
- Smooth scroll-reveal animations
- Professional glass morphism effects

**Technology:**
- Built with Next.js 14 (modern React framework)
- TypeScript for code reliability
- Tailwind CSS for styling
- Framer Motion for animations
- Fully responsive and fast-loading

**Content:**
- 10 sections matching your PDF exactly
- Team showcase with 4 member profiles
- Unity Workbench tool demonstrations
- Financial projections and roadmap
- Competitive analysis and market data

## 🌐 Deployment Options

### Option 1: Vercel (Easiest - Recommended)
```bash
npm i -g vercel
vercel
```
✅ Free for personal projects
✅ Automatic HTTPS
✅ Global CDN
✅ One-command deploy

### Option 2: Netlify
```bash
npm i -g netlify-cli
netlify deploy --prod
```
✅ Free tier available
✅ Simple deployment
✅ Good performance

### Option 3: GitHub Pages
See SETUP.md for static export instructions

## 🆘 Common Issues & Solutions

### "npm not found"
**Solution:** Install Node.js from nodejs.org

### Port 3000 already in use
**Solution:** 
```bash
npx kill-port 3000
npm run dev
```

### Photos not showing
**Solution:**
1. Check file names match exactly
2. Files in correct folder (`public/team/`)
3. Hard refresh: Ctrl+Shift+R

### Site won't load
**Solution:**
1. Check terminal for errors
2. Run `npm install` again
3. Clear `.next` folder and rebuild
4. Try different browser

## 💡 Pro Tips

1. **Practice Navigation:** Get comfortable scrolling through sections smoothly
2. **Highlight Features:** Point out the firefly animations as thematic design
3. **Show Mobile:** Demonstrate responsive design on tablet/phone
4. **Demo Tools:** Make sure Unity Workbench GIFs are impressive
5. **Team Section:** End with strong team introduction

## 📞 Need Help?

**Step-by-step guides:**
- Adding photos/GIFs: `HOW_TO_ADD_CONTENT.md`
- Detailed setup: `SETUP.md`
- Quick tips: `QUICK_REFERENCE.md`

**Before launch:**
- Complete checklist: `LAUNCH_CHECKLIST.md`
- Project overview: `PROJECT_SUMMARY.md`

**Still stuck?**
1. Check browser console (F12) for errors
2. Read the error message
3. Google the error
4. Check documentation files
5. Ask team member

## ✅ Ready Checklist

You're ready to present when:
- [ ] Site runs without errors
- [ ] All 4 team photos show
- [ ] All 3 demo GIFs play
- [ ] Team info is accurate
- [ ] Site loads quickly (< 3 seconds)
- [ ] Mobile version works
- [ ] Site is deployed online
- [ ] You've practiced navigation

## 🎓 Learning Resources

If you want to customize further:
- [Next.js Docs](https://nextjs.org/docs) - Framework
- [Tailwind CSS](https://tailwindcss.com/docs) - Styling
- [Framer Motion](https://www.framer.com/motion/) - Animations

## 🎉 You're All Set!

**What you have:**
- ✅ Professional pitch deck website
- ✅ Philippine mythology theme
- ✅ Animated fireflies
- ✅ Fully responsive design
- ✅ Ready to deploy
- ✅ All sections implemented

**What you need to add:**
- ⏳ 4 team photos
- ⏳ 3 demo GIFs
- ⏳ Update team info

**Time to complete:** 15-30 minutes

---

## 🚀 Start Now!

```bash
# 1. Open terminal in this folder
cd /path/to/PitchDeck

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open browser
# Go to: http://localhost:3000
```

**That's it!** Your pitch deck is running! 🎊

---

**Questions?** Check the other documentation files or ask your team.

**Good luck with your pitch!** You're going to do great! 💪

---

*Created for the Echoes of Bathala team*  
*TECHNOPRENEURSHIP (BM2506)*  
*November 26, 2026*
