# 📖 RamenHub - Complete Setup Guide with Screenshots Guide

## Step-by-Step Setup (Detailed)

---

## STEP 1: Install Node.js

### What is Node.js?
Think of it as the foundation - it lets you run JavaScript on your computer and manage projects.

### How to Install:

1. Go to: https://nodejs.org/
2. Click the big "LTS" button (Long Term Support)
3. Click Download & Run the installer
4. Follow the installation wizard (just click "Next" → "Install")
5. Restart your computer

### Verify Installation:

Open Terminal/Command Prompt and type:
```bash
node --version
npm --version
```

You should see version numbers like:
```
v18.17.0
9.6.7
```

If you see numbers, ✅ Node.js is installed!

---

## STEP 2: Create a React Project

### Open Terminal/Command Prompt

**Windows:**
- Press `Windows + R`
- Type `cmd` and press Enter

**Mac:**
- Press `Cmd + Space`
- Type `terminal` and press Enter

### Run This Command:

```bash
npx create-react-app ramenhub
```

This creates a new folder called `ramenhub` with everything you need.

### ⏳ Wait 5-10 minutes while it installs...

You'll see output like:
```
Creating a new React app in /path/to/ramenhub...
Installing packages...
[████████████████████] 100%
Success! Created ramenhub at /path/to/ramenhub
```

### Navigate to Your Project:

```bash
cd ramenhub
```

Now you're in the project folder.

---

## STEP 3: Copy All the App Files

### Open File Explorer/Finder

Navigate to: `ramenhub` → `src` folder

### Delete These Files:
- `App.jsx` (or `App.js`)
- `App.css`
- `index.css`

### Add These New Files:

**Download all files from the outputs and copy them into `src` folder:**

**File Tree Should Look Like:**
```
ramenhub/
├── node_modules/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/                          ← You are here
│   ├── App.jsx                  ✅ NEW FILE
│   ├── index.js                 (keep as is)
│   ├── index.css                (update below)
│   ├── constants/               ✅ NEW FOLDER
│   │   └── colors.js
│   ├── data/                    ✅ NEW FOLDER
│   │   └── mockData.js
│   ├── screens/                 ✅ NEW FOLDER
│   │   ├── LoginScreen.jsx
│   │   ├── HomeScreen.jsx
│   │   ├── RestaurantDetailScreen.jsx
│   │   ├── SearchScreen.jsx
│   │   ├── OrdersScreen.jsx
│   │   ├── ProfileScreen.jsx
│   │   └── TrackingScreen.jsx
│   └── components/              ✅ NEW FOLDER
│       ├── CartSheet.jsx
│       ├── OrderSuccess.jsx
│       └── BottomNav.jsx
├── package.json
└── package-lock.json
```

---

## STEP 4: Update index.css

### Open `src/index.css` with a Text Editor

Clear all content and paste this:

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

code {
  font-family: source-code-pro, Menlo, Monaco, Consolas, 'Courier New', monospace;
}
```

### Save the file (Ctrl+S or Cmd+S)

---

## STEP 5: Verify index.js

### Open `src/index.js`

Make sure it looks like this:

```jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

If it looks the same, ✅ you're good!

---

## STEP 6: Start the App!

### In Terminal, Type:

```bash
npm start
```

### You'll See:

```
Compiled successfully!

You can now view ramenhub in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.1.x:3000

Note that the development build is not optimized.
To create a production build, use npm run build.
```

### 🎉 Your App is Running!

The browser will automatically open to: **http://localhost:3000**

You should see the RamenHub login screen with:
- Logo 🍜
- "Welcome Back" title
- Email & Password fields
- Demo Login button

---

## STEP 7: Test It Out!

### Click "Demo Login"

OR manually enter:
- **Email:** demo@ramenhub.com
- **Password:** demo123

### Congratulations! 🎉

You should now see:
- Home screen with restaurants
- Location picker (Tokyo, Osaka, etc)
- Search bar
- Category filters
- Restaurant cards

### Try These Actions:

✅ Click a restaurant → See menu
✅ Click "+ Add" → Item goes to cart
✅ Click floating cart → See shopping cart
✅ Click "Place Order" → Order confirmation
✅ Follow tracking → See live progress
✅ Click Orders tab → See order history
✅ Click Profile → See settings

---

## 🐛 Common Issues & Solutions

### Issue #1: "Port 3000 is already in use"

**What it means:** Something else is using that port

**Fix:**
```bash
npm start -- --port 3001
```

This uses port 3001 instead. Go to http://localhost:3001

---

### Issue #2: "Module not found: Can't resolve './screens/...'"

**What it means:** Files are in wrong location

**Fix:**
1. Check your `src` folder structure matches the tree above
2. Make sure folders are: `screens/`, `components/`, `constants/`, `data/`
3. Make sure files are INSIDE those folders

---

### Issue #3: "Unexpected token" or "SyntaxError"

**What it means:** A file has a typo or wrong code

**Fix:**
1. Check the file exists exactly
2. Look at the error message - it tells you which file has the problem
3. Re-download that file and replace it

---

### Issue #4: App looks ugly or is broken

**What it means:** Browser cached old files

**Fix:**
1. Press `Ctrl+Shift+Delete` (Windows) or `Cmd+Shift+Delete` (Mac)
2. Select "All time" and clear cache
3. Go back to http://localhost:3000
4. Refresh the page (F5)

---

### Issue #5: "Cannot find module 'react'"

**What it means:** Something went wrong during installation

**Fix:**
```bash
# Stop the app (Ctrl+C)
# Then run:
rm -rf node_modules package-lock.json
npm install
npm start
```

This reinstalls everything fresh.

---

## 📱 Test on Your Phone

### Find Your Computer's IP:

**Windows:**
```bash
ipconfig
```
Look for "IPv4 Address" - should be something like `192.168.1.50`

**Mac/Linux:**
```bash
ifconfig
```
Look for "inet" - should be something like `192.168.1.50`

### On Your Phone:

1. Connect to same WiFi as your computer
2. Open browser on phone
3. Go to: `http://YOUR_IP:3000`
   (Replace YOUR_IP with the address from above)
4. You can now test the app on your phone! 📱

---

## 📁 Project Organization

### Understand the Structure:

```
ramenhub/              ← Your project folder
├── node_modules/      ← All dependencies (auto-created)
├── public/            ← Static files (HTML, favicon)
├── src/               ← Your code!
│   ├── App.jsx        ← Main app component
│   ├── index.js       ← Entry point
│   ├── constants/     ← Colors & design tokens
│   ├── data/          ← Mock restaurants
│   ├── screens/       ← Full-page components
│   └── components/    ← Reusable components
├── package.json       ← Project info & dependencies
└── README.md          ← Documentation
```

### What Each Folder Does:

- **node_modules** - Don't touch! Has all installed packages
- **public** - Static files that don't change
- **src** - YOUR CODE! This is what you edit
- **constants** - Colors & design system
- **data** - Fake restaurant data
- **screens** - Full pages (Home, Profile, etc)
- **components** - Buttons, modals, etc

---

## 🔧 Customization Guide

### Change App Name:

**In `public/index.html` (around line 6):**
```html
<title>RamenHub</title>  ← Change this to your name
```

### Add New Restaurant:

**In `src/data/mockData.js`:**

Find the `restaurants` array and add:

```javascript
{
  id: 7,
  name: "Your Restaurant",
  category: "ramen",
  rating: 4.8,
  reviews: 500,
  location: "tokyo",
  deliveryTime: "25-35",
  deliveryFee: "Free",
  distance: "2 km",
  cuisines: ["Ramen", "Japanese"],
  image: "🍜",
  badge: "Popular",
  description: "Amazing ramen restaurant",
  promo: "20% OFF",
  hours: "11:00 AM - 10:00 PM",
  phone: "+81-3-1234-5678",
  address: "123 Main St",
  menu: [
    {
      id: 701,
      name: "Tonkotsu Ramen",
      price: 12.99,
      desc: "Rich pork broth",
      category: "ramen",
      image: "🍜",
      popular: true,
      rating: 4.8
    }
  ]
}
```

### Change Colors:

**In `src/constants/colors.js`:**

```javascript
export const COLORS = {
  primary: "#1A1A1A",      // Black
  accent: "#E63946",       // Red
  success: "#2ECC71",      // Green
  // Change these to your colors!
};
```

---

## 🚀 Deploy to Internet

### Option 1: Netlify (Easiest, FREE)

```bash
# Step 1: Build
npm run build

# Step 2: Go to https://app.netlify.com/drop
# Step 3: Drag the "build" folder
# Step 4: Your app is live! 🎉
```

You get a URL like: `beautiful-app-123.netlify.app`

### Option 2: Vercel (Also FREE)

```bash
# Step 1: Install Vercel
npm i -g vercel

# Step 2: Deploy
vercel

# Step 3: Follow the prompts
```

---

## ✅ Success Checklist

Before you celebrate, make sure:

- [x] Node.js installed (`node --version` works)
- [x] Created React app with `npx create-react-app ramenhub`
- [x] All files copied to `src` folder
- [x] Folder structure matches above
- [x] Updated `src/index.css`
- [x] `npm start` runs without errors
- [x] Can see login screen at http://localhost:3000
- [x] Can login with demo account
- [x] Can browse restaurants
- [x] Can add items to cart
- [x] Can place orders
- [x] Can track orders
- [x] Can view profile & settings

If all checked: **🎉 YOU'RE DONE! CONGRATULATIONS! 🍜**

---

## 🆘 Still Need Help?

1. **Read SETUP.md** - Full detailed guide
2. **Check browser console** - F12 to see actual errors
3. **Google the error** - Usually someone else had it
4. **Try clearing cache** - Ctrl+Shift+Delete
5. **Reinstall node_modules** - See Issue #5 above

---

## 📚 Learn More

- React Official: https://react.dev
- JavaScript: https://javascript.info
- CSS: https://mdn.io/css
- Terminal Commands: https://www.freecodecamp.org/news/command-line-for-beginners/

---

## 🎉 You Made It!

You now have a **production-ready delivery app** running locally on your computer! 

Next steps:
- Customize colors and fonts
- Add more restaurants
- Deploy to the internet
- Share with friends
- Build your business! 💼

**Happy coding! 🚀**
