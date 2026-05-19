# ⚡ RamenHub - Quick Start (5 Minutes)

## 🎯 TL;DR - Super Fast Setup

### 1️⃣ Have Node.js? (Check: `node --version`)
If not: https://nodejs.org/ → Download & Install

### 2️⃣ Create React App
```bash
npx create-react-app ramenhub
cd ramenhub
```
⏳ Wait 5-10 minutes...

### 3️⃣ Copy Files to `src` folder
Download all files and put them in `src`:
```
src/
├── App.jsx (replace existing)
├── constants/colors.js
├── data/mockData.js
├── screens/ (all 7 files)
└── components/ (all 3 files)
```

### 4️⃣ Update `src/index.css`
```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'DM Sans', sans-serif;
}
```

### 5️⃣ Run It!
```bash
npm start
```

🎉 Open http://localhost:3000

---

## 🔑 Demo Login
- Email: `demo@ramenhub.com`
- Password: `demo123`

Or click **"Demo Login"** button

---

## 🎮 Try These:

1. **Home** - Browse restaurants
2. **Search** - Find dishes
3. **Menu** - Click restaurant
4. **Cart** - Click floating cart button
5. **Checkout** - Place order
6. **Track** - See live tracking
7. **Orders** - View history
8. **Profile** - User settings

---

## 📁 File Structure
```
ramenhub/
├── src/
│   ├── App.jsx (main)
│   ├── constants/colors.js
│   ├── data/mockData.js
│   ├── screens/ (7 screens)
│   ├── components/ (3 components)
│   ├── index.js (keep as is)
│   └── index.css (update above)
└── public/
    └── index.html
```

---

## ❌ If Something Goes Wrong

**Error: "port 3000 in use"**
```bash
npm start -- --port 3001
```

**Error: "module not found"**
- Check file paths match structure above
- All folders must be in `src/`

**App looks ugly**
- Press Ctrl+Shift+Delete → Clear cache → Refresh

**Still broken?**
```bash
rm -rf node_modules package-lock.json
npm install
npm start
```

---

## 🚀 Want to Deploy?

**Netlify (Easiest)**
1. `npm run build`
2. Go to https://app.netlify.com/drop
3. Drag `build` folder
4. Done! It's live 🎉

---

## 📚 Full Setup Guide
See **SETUP.md** for detailed instructions

---

**That's it! You're done! Enjoy your ramen app! 🍜**
