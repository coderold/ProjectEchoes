# 🚀 Launch Checklist - Echoes of Bathala Pitch Deck

Use this checklist to ensure everything is ready for your pitch presentation.

## 📋 Pre-Development

- [ ] Node.js 18+ installed
- [ ] Code editor installed (VS Code recommended)
- [ ] Git installed (optional, for version control)
- [ ] Terminal/command prompt accessible

## 🛠️ Initial Setup

- [ ] Navigate to project folder in terminal
- [ ] Run `npm install` successfully
- [ ] Run `npm run dev` without errors
- [ ] Open http://localhost:3000 in browser
- [ ] Verify all sections load correctly
- [ ] Check firefly animations appear
- [ ] Test smooth scrolling between sections
- [ ] Test mobile menu (resize browser window)

## 📸 Content Addition

### Team Photos
- [ ] Photo of Mark Joseph D. Amarille → `public/team/mark.jpg`
- [ ] Photo of Andrei Dimasaka → `public/team/andrei.jpg`
- [ ] Photo of Ron Sherwin Bugarin → `public/team/ron.jpg`
- [ ] Photo of Matthew Molina → `public/team/matthew.jpg`
- [ ] All photos are 800x800px and < 500KB
- [ ] All photos load correctly on the Team section

### Demo GIFs
- [ ] Quest tool demo → `public/demos/quest-tool.gif`
- [ ] VFX timeline demo → `public/demos/vfx-timeline.gif`
- [ ] Collision authoring demo → `public/demos/collision-authoring.gif`
- [ ] All GIFs are optimized (< 2MB each)
- [ ] Updated `Game.tsx` to display GIFs (see SETUP.md)
- [ ] All GIFs play correctly in browser

## ✏️ Content Customization

- [ ] Updated team member bios in `Team.tsx`
- [ ] Added real GitHub links (or removed placeholders)
- [ ] Added real LinkedIn links (or removed placeholders)
- [ ] Updated email addresses to real ones
- [ ] Reviewed all section content for accuracy
- [ ] Fixed any typos or outdated information
- [ ] Customized colors (if desired) in `tailwind.config.js`

## 🧪 Testing

### Desktop Testing
- [ ] All sections display correctly
- [ ] Navigation works smoothly
- [ ] All animations play properly
- [ ] Fireflies are visible and animating
- [ ] Team photos display correctly
- [ ] Demo GIFs play/loop correctly
- [ ] Footer links work
- [ ] No console errors (F12 → Console tab)

### Mobile Testing
- [ ] Hamburger menu works
- [ ] All sections are readable
- [ ] Text is appropriately sized
- [ ] Images scale properly
- [ ] Navigation closes after clicking link
- [ ] Animations work (not too heavy)
- [ ] Page loads reasonably fast

### Browser Testing
- [ ] Chrome (desktop)
- [ ] Firefox (desktop)
- [ ] Safari (desktop - if on Mac)
- [ ] Edge (desktop)
- [ ] Chrome (mobile)
- [ ] Safari (mobile - if on iPhone)

## 🏗️ Build & Deploy

### Pre-Deploy
- [ ] Run `npm run build` successfully
- [ ] No build errors or warnings
- [ ] Run `npm run start` to test production build
- [ ] Production build works correctly

### Deployment (Choose One)

#### Vercel Deployment
- [ ] Install Vercel CLI: `npm i -g vercel`
- [ ] Run `vercel` command
- [ ] Follow prompts
- [ ] Copy deployment URL
- [ ] Test live site
- [ ] All features work on live site

#### Netlify Deployment
- [ ] Install Netlify CLI: `npm i -g netlify-cli`
- [ ] Run `netlify deploy --prod`
- [ ] Follow prompts
- [ ] Copy deployment URL
- [ ] Test live site
- [ ] All features work on live site

#### Manual Deployment
- [ ] Run `npm run build`
- [ ] Upload `.next` folder to hosting
- [ ] Configure hosting for Next.js
- [ ] Copy deployment URL
- [ ] Test live site

## 🎯 Pre-Presentation

### Technical Prep
- [ ] Site is live and accessible
- [ ] Deployment URL saved and ready to share
- [ ] Tested site on presentation device
- [ ] Internet connection verified
- [ ] Backup plan ready (local dev server or screenshots)

### Content Review
- [ ] All team information is accurate
- [ ] All numbers match pitch deck PDF
- [ ] No placeholder text remains
- [ ] All images and GIFs load properly
- [ ] Site looks professional and polished

### Presentation Practice
- [ ] Practiced navigating between sections smoothly
- [ ] Identified key sections to highlight
- [ ] Prepared talking points for each section
- [ ] Timed the walkthrough
- [ ] Practiced on actual presentation device
- [ ] Tested site in presentation venue (if possible)

## 📱 Day of Presentation

### Morning Checklist
- [ ] Site is still live and working
- [ ] All sections load correctly
- [ ] Team photos visible
- [ ] Demo GIFs playing
- [ ] Mobile menu works (if demoing on tablet)
- [ ] Presentation device charged
- [ ] Backup device ready (optional)

### Bring to Venue
- [ ] Laptop/tablet with site open
- [ ] Charger
- [ ] Backup device (optional)
- [ ] Written backup (PDF) in case of technical issues
- [ ] Site URL written down or QR code printed

### During Setup
- [ ] Connect to venue WiFi
- [ ] Open site and verify it loads
- [ ] Test smooth scrolling
- [ ] Adjust screen brightness
- [ ] Close unnecessary browser tabs
- [ ] Silence notifications
- [ ] Have site ready on correct section (Hero)

## 🎤 During Presentation

### Navigation Tips
- [ ] Start at Hero section
- [ ] Use navigation menu or smooth scroll
- [ ] Highlight firefly animations
- [ ] Show off responsive design (optional)
- [ ] Demonstrate Unity Workbench GIFs
- [ ] End at Team section

### Talking Points
- [ ] Mention modern tech stack
- [ ] Point out Philippine mythology theme
- [ ] Highlight technical achievements (60Hz, benchmarks)
- [ ] Show competitive advantages
- [ ] Emphasize bootstrapped feasibility
- [ ] Introduce team members with photos

## ✅ Final Checks (1 Hour Before)

- [ ] Site is live
- [ ] Device is charged
- [ ] WiFi connection works
- [ ] Site loads in < 3 seconds
- [ ] All sections accessible
- [ ] Team confident with navigation
- [ ] Backup plan in place
- [ ] Ready to impress! 🎉

## 🆘 Emergency Backup Plan

If site goes down or won't load:

**Plan A:** Local Development Server
1. Run `npm run dev` on laptop
2. Use http://localhost:3000
3. No internet needed

**Plan B:** Presentation Mode
1. Take screenshots of all sections
2. Put in PowerPoint/Keynote
3. Present as slides

**Plan C:** PDF Backup
1. Use original pitch deck PDF
2. Mention website as "coming soon"
3. Explain features verbally

## 📊 Post-Presentation

- [ ] Share site URL with attendees
- [ ] Collect feedback
- [ ] Note any technical issues
- [ ] Update site if needed
- [ ] Consider adding features based on feedback
- [ ] Celebrate! 🎊

---

## 🎯 Success Criteria

Your pitch deck website is ready when:

✅ All sections load without errors
✅ Team photos are professional and visible
✅ Demo GIFs showcase tools effectively
✅ Navigation is smooth and intuitive
✅ Site loads quickly (< 3 seconds)
✅ Design looks polished and professional
✅ No Lorem Ipsum or placeholder content
✅ Mobile version works well
✅ You're confident navigating it live

---

## 💪 You've Got This!

Remember:
- The site demonstrates your technical capability
- It's a living proof of your execution skills
- The design reflects your attention to detail
- It sets you apart from other pitches

**Good luck with your presentation!** 🚀

---

**Questions or Issues?**
1. Check SETUP.md
2. Review QUICK_REFERENCE.md
3. Check browser console for errors
4. Test in different browser
5. Ask team member for help

**Break a leg!** 🎭
