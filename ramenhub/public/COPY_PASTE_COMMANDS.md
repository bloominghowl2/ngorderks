# ⌨️ RamenHub - Copy-Paste Setup Commands

## For the Impatient (Just Copy & Paste!)

---

## OPTION 1: Windows Users

### Step 1: Install Node.js
Go to: https://nodejs.org/ → Download LTS → Install → Restart

### Step 2: Open Command Prompt
- Press `Windows + R`
- Type `cmd`
- Press Enter

### Step 3: Run These Commands (One at a Time)

```bash
npx create-react-app ramenhub
```

⏳ Wait 5-10 minutes...

```bash
cd ramenhub
```

Then:

```bash
npm start
```

**That's it! Browser will open automatically at http://localhost:3000**

---

## OPTION 2: Mac Users

### Step 1: Install Node.js
Go to: https://nodejs.org/ → Download LTS → Install

### Step 2: Open Terminal
- Press `Cmd + Space`
- Type `terminal`
- Press Enter

### Step 3: Run These Commands

```bash
npx create-react-app ramenhub
```

⏳ Wait 5-10 minutes...

```bash
cd ramenhub
npm start
```

**Browser opens at http://localhost:3000**

---

## OPTION 3: Linux Users

### Step 1: Install Node.js (Ubuntu/Debian)

```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

### Step 2: Create App

```bash
npx create-react-app ramenhub
cd ramenhub
npm start
```

**Open http://localhost:3000 in browser**

---

## STEP 4: Copy Files (All Systems)

### Before starting the app, you need to:

1. **Download ALL files** from outputs folder
2. **Navigate to:** `ramenhub` → `src` folder
3. **Delete:** `App.jsx`, `App.css`, `index.css`
4. **Copy into `src`:**
   - `App.jsx`
   - `constants/` folder
   - `data/` folder
   - `screens/` folder
   - `components/` folder

### Update `src/index.css`

Open `src/index.css` and paste this:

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

Save it (Ctrl+S / Cmd+S)

---

## STEP 5: Run the App!

In your terminal (make sure you're in `ramenhub` folder):

```bash
npm start
```

### You should see:
```
Compiled successfully!

You can now view ramenhub in the browser.

  Local:            http://localhost:3000
```

Your browser will open automatically! 🎉

---

## 🔑 Demo Login

In the app, use:
- **Email:** demo@ramenhub.com
- **Password:** demo123

Or click the **"Demo Login"** button

---

## 🛠️ Useful Commands

### Stop the app:
```bash
Ctrl+C
```

### Run with different port:
```bash
npm start -- --port 3001
```

### Build for production:
```bash
npm run build
```

### Install node_modules again:
```bash
npm install
```

### Clear cache and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
npm start
```

---

## ❌ If Port 3000 is Busy

Use a different port:
```bash
npm start -- --port 3001
npm start -- --port 3002
npm start -- --port 3003
```

Then go to:
- http://localhost:3001
- http://localhost:3002
- http://localhost:3003

---

## 📱 Test on Your Phone

### Find Your IP Address

**Windows:**
```bash
ipconfig
```
Look for "IPv4 Address" like `192.168.1.50`

**Mac:**
```bash
ifconfig
```
Look for "inet" like `192.168.1.50`

### On Your Phone:
1. Connect to same WiFi as computer
2. Open browser
3. Type: `http://YOUR_IP:3000`
4. Test the app!

---

## 🚀 Deploy (Make It Live Online)

### Using Netlify:

```bash
npm run build
```

Then:
1. Go to https://app.netlify.com/drop
2. Drag the `build` folder there
3. Your app is live! 🎉

You get a URL like: `your-app-123.netlify.app`

### Using Vercel:

```bash
npm i -g vercel
vercel
```

Follow the prompts and your app is live!

---

## 🐛 Troubleshooting Commands

### Something broken? Try this sequence:

```bash
# Stop the app (Ctrl+C)

# Clear cache
rm -rf node_modules package-lock.json

# Reinstall
npm install

# Start again
npm start
```

This fixes 90% of issues!

---

## 📊 Check Installation

To verify Node.js is installed:

```bash
node --version
npm --version
```

Should show versions like:
```
v18.17.0
9.6.7
```

---

## 🎯 Quick Reference

| Goal | Command |
|------|---------|
| Create app | `npx create-react-app ramenhub` |
| Enter folder | `cd ramenhub` |
| Start app | `npm start` |
| Stop app | `Ctrl+C` |
| Build app | `npm run build` |
| Install deps | `npm install` |
| Reinstall all | `rm -rf node_modules && npm install` |
| Different port | `npm start -- --port 3001` |

---

## ✅ You're Good If:

```bash
$ node --version
v18.0.0

$ npm --version
9.0.0

$ cd ramenhub
$ npm start
# (Browser opens with app running)
```

---

## 🎓 File Structure Quick Check

After setup, verify you have:

```
ramenhub/src/
├── App.jsx ✅
├── index.js ✅
├── index.css ✅
├── constants/ ✅
│   └── colors.js
├── data/ ✅
│   └── mockData.js
├── screens/ ✅
│   ├── LoginScreen.jsx
│   ├── HomeScreen.jsx
│   ├── RestaurantDetailScreen.jsx
│   ├── SearchScreen.jsx
│   ├── OrdersScreen.jsx
│   ├── ProfileScreen.jsx
│   └── TrackingScreen.jsx
└── components/ ✅
    ├── CartSheet.jsx
    ├── OrderSuccess.jsx
    └── BottomNav.jsx
```

All folders there? ✅ You're ready!

---

## 🚨 If You Get Errors

### Error: "port 3000 in use"
```bash
npm start -- --port 3001
```

### Error: "Module not found"
- Check file paths match the structure above
- Make sure all folders are in `src/`

### Error: "Cannot find module react"
```bash
rm -rf node_modules package-lock.json
npm install
npm start
```

### Error: App looks broken/cached
- Press Ctrl+Shift+Delete
- Clear browser cache
- Refresh page

---

## 📞 Getting Help

1. **Check SETUP_DETAILED.md** - Has full troubleshooting
2. **See Browser Console** - Press F12 to see real errors
3. **Google the error** - Usually has solutions
4. **Ask on Stack Overflow** - React community is helpful

---

## 🎉 That's It!

You now have everything to run RamenHub locally! 

```bash
# The essentials:
npx create-react-app ramenhub
cd ramenhub
npm start

# (then copy files as shown above)
```

**Enjoy your app! 🍜**

---

**Questions? See START_HERE.md or SETUP_DETAILED.md**

**Ready? Pick your OS above and start copying commands! ⬆️**
