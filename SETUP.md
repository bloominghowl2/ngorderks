# 🚀 RamenHub - Local Setup Guide

Complete step-by-step instructions to run the app on your computer.

## Prerequisites

Make sure you have these installed on your computer:

### 1. Node.js & npm
Download from: https://nodejs.org/

**Check if installed:**
```bash
node --version
npm --version
```

Should show version numbers like `v18.0.0` and `9.0.0`

---

## ✅ Setup Steps

### Step 1: Create a New React Project

Open your terminal/command prompt and run:

```bash
npx create-react-app ramenhub
cd ramenhub
```

This creates a new React project. **Wait 5-10 minutes** for it to install.

### Step 2: Replace the Files

Navigate to `src` folder in your project and:

**Delete these files:**
- `App.jsx` (or `App.js`)
- `App.css`
- `index.css`

**Download all files from the outputs:**

Copy these folders/files into your `src` folder:

```
src/
├── App.jsx                    (new)
├── constants/
│   └── colors.js
├── data/
│   └── mockData.js
├── screens/
│   ├── LoginScreen.jsx
│   ├── HomeScreen.jsx
│   ├── RestaurantDetailScreen.jsx
│   ├── SearchScreen.jsx
│   ├── OrdersScreen.jsx
│   ├── ProfileScreen.jsx
│   └── TrackingScreen.jsx
├── components/
│   ├── CartSheet.jsx
│   ├── OrderSuccess.jsx
│   └── BottomNav.jsx
├── index.js               (keep as is)
└── index.css              (empty or minimal)
```

### Step 3: Update index.css

Replace the content of `src/index.css` with:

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

### Step 4: Update index.js

Make sure `src/index.js` looks like this:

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

### Step 5: Run the App

In your terminal, run:

```bash
npm start
```

The app will automatically open at: **http://localhost:3000**

---

## 🎯 What You Should See

1. **Login Screen** with "Welcome Back" title
2. RamenHub logo (🍜)
3. Email & Password input fields
4. Demo Login button

### Test Login

Click **"Demo Login"** or enter:
- Email: `demo@ramenhub.com`
- Password: `demo123`

---

## 📁 Folder Structure After Setup

```
ramenhub/
├── node_modules/                 (auto-created)
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── App.jsx                   ← MAIN APP
│   ├── index.js
│   ├── index.css
│   ├── constants/
│   │   └── colors.js
│   ├── data/
│   │   └── mockData.js
│   ├── screens/
│   │   ├── LoginScreen.jsx
│   │   ├── HomeScreen.jsx
│   │   ├── RestaurantDetailScreen.jsx
│   │   ├── SearchScreen.jsx
│   │   ├── OrdersScreen.jsx
│   │   ├── ProfileScreen.jsx
│   │   └── TrackingScreen.jsx
│   └── components/
│       ├── CartSheet.jsx
│       ├── OrderSuccess.jsx
│       └── BottomNav.jsx
├── package.json
├── package-lock.json
└── README.md
```

---

## 🐛 Troubleshooting

### Issue: "Port 3000 is already in use"

**Solution:** Kill the process or use a different port:
```bash
npm start -- --port 3001
```

### Issue: "Module not found" errors

**Solution:** Make sure all files are in the correct folders. Check the folder structure above.

### Issue: "React is not defined"

**Solution:** Make sure you have `import React from 'react'` at the top of component files (or it's optional in newer React versions).

### Issue: Styles look wrong

**Solution:** Clear browser cache:
- Press `Ctrl+Shift+Delete` (or `Cmd+Shift+Delete` on Mac)
- Select "All time" and clear

### Issue: App won't start

**Solution:** 
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm start
```

---

## 🎮 How to Use the App

### Login
- Use Demo Login or create account
- Email must have `@`
- Password minimum 6 characters

### Home Screen
- Click location dropdown to change city
- Select category filters (Ramen, Sushi, etc)
- Click restaurant card to view menu

### Restaurant Screen
- See all menu items with prices
- Click "+ Add" button to add items
- Quantity controls appear after adding

### Shopping Cart
- Floating cart bar at bottom shows count & total
- Click it to open cart modal
- Adjust quantities or remove items
- Click "Place Order" to checkout

### Order Tracking
- After placing order, see live progress bar
- 4 steps: Confirming → Preparing → On Way → Arrived
- See order details and items
- Message or call driver buttons

### Orders History
- In Orders tab, see all past orders
- Click active orders to track
- See status, date, and total

### Profile
- View account info
- Toggle notifications & rewards
- See statistics (total orders, spent, points)
- Sign out button at bottom

---

## 🔧 Customization

### Change Colors

Edit `src/constants/colors.js`:

```javascript
export const COLORS = {
  primary: "#1A1A1A",      // Change these
  accent: "#E63946",
  success: "#2ECC71",
  // ... etc
};
```

### Add Restaurant

Edit `src/data/mockData.js` and add to `restaurants` array:

```javascript
{
  id: 7,
  name: "Your Restaurant Name",
  category: "ramen",
  rating: 4.8,
  reviews: 543,
  location: "tokyo",
  deliveryTime: "25-35",
  deliveryFee: "Free",
  distance: "1.5 km",
  cuisines: ["Ramen", "Japanese"],
  image: "🍜",
  badge: "Popular",
  description: "Your description",
  promo: "20% OFF",
  hours: "11:00 AM - 10:00 PM",
  phone: "+81-3-1234-5678",
  address: "Your address",
  menu: [
    {
      id: 701,
      name: "Dish Name",
      price: 12.99,
      desc: "Dish description",
      category: "ramen",
      image: "🍜",
      popular: true,
      rating: 4.8
    }
  ]
}
```

### Change App Name

1. In `public/index.html`:
```html
<title>RamenHub</title>
```

2. In `package.json`:
```json
"name": "ramenhub",
```

---

## 📦 Available npm Scripts

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Eject configuration (NOT recommended)
npm run eject
```

---

## 🌐 Deploy to the Internet

### Deploy to Netlify (FREE)

1. Build the app:
```bash
npm run build
```

2. Go to: https://app.netlify.com/drop

3. Drag the `build` folder into Netlify

4. Your app is live! 🎉

### Deploy to Vercel (FREE)

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Run:
```bash
vercel
```

3. Follow the prompts

4. Your app is live! 🎉

---

## 📱 Mobile Testing

### Test on your phone:

1. Find your computer's IP address:

**Windows:**
```bash
ipconfig
# Look for "IPv4 Address" like 192.168.x.x
```

**Mac/Linux:**
```bash
ifconfig
# Look for "inet" like 192.168.x.x
```

2. On your phone's browser, go to:
```
http://YOUR_IP_ADDRESS:3000
```

3. Test the app on your phone!

---

## ⚡ Performance Tips

### Make it faster:

1. Install recommended extensions:
```bash
npm install --legacy-peer-deps
```

2. Use production build:
```bash
npm run build
npm install -g serve
serve -s build
```

---

## 📚 Learning Resources

- React Docs: https://react.dev
- JavaScript: https://javascript.info
- CSS: https://developer.mozilla.org/en-US/docs/Web/CSS
- Emojis: https://www.unicode.org/emoji/charts

---

## 🎓 Next Steps

After setup, you can:

1. **Add a backend** - Connect to a real database
2. **Add payment** - Integrate Stripe or PayPal
3. **Add authentication** - Use Firebase or Auth0
4. **Deploy** - Put it on the internet
5. **Customize** - Change colors, add features
6. **Share** - Share with friends and family

---

## ❓ Need Help?

1. **Check troubleshooting** section above
2. **Read the README.md** for full features
3. **Check browser console** - Press F12 to see errors
4. **Google the error** - Most errors have solutions online

---

## ✅ Success Checklist

After following these steps, you should have:

- [x] Node.js installed
- [x] Created React project
- [x] Copied all files
- [x] Updated index.js and index.css
- [x] App running on localhost:3000
- [x] Can login with demo account
- [x] Can browse restaurants
- [x] Can add items to cart
- [x] Can place orders
- [x] Can track orders
- [x] Can view profile

If all checked, **you're ready to go! 🚀**

---

**Happy coding! Enjoy your RamenHub app! 🍜**
