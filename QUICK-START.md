# 🚀 Quick Start Guide

## Setup (5 minutes)

1. **Install Node.js** (if not already installed)
   - Download from: https://nodejs.org/
   - Choose LTS version

2. **Open Terminal/Command Prompt**
   - Windows: Press `Win + R`, type `cmd`, press Enter
   - Mac: Press `Cmd + Space`, type `terminal`, press Enter
   - Linux: Press `Ctrl + Alt + T`

3. **Navigate to the project folder**
   ```bash
   cd path/to/valentine-app
   ```

4. **Install dependencies**
   ```bash
   npm install
   ```
   (This will take 1-2 minutes)

5. **Start the app**
   ```bash
   npm run dev
   ```

6. **Open in browser**
   - Visit: http://localhost:5173
   - The app will open automatically!

## 🎨 Customize for Your Partner

### Change the Name (Line 106 in src/App.jsx)
```jsx
// Change "Manu" to your partner's name
<h1 className="title">
  Your Partner's Name,
</h1>
```

### Add Your Own Messages (Lines 13-22 in src/App.jsx)
```jsx
const noMessages = [
  "Your funny message 1 💔",
  "Your funny message 2 😢",
  // Add more...
];
```

### Change Colors (src/index.css)
```css
/* Edit these values */
--rose-500: #f43f5e;  /* Main pink color */
--pink-500: #ec4899;  /* Accent pink */
```

## 📱 Share the App

### Option 1: Share Locally
- Keep `npm run dev` running
- Share your computer's IP address with your partner
- They can visit: `http://your-ip:5173`

### Option 2: Deploy Online (Free)
- Use Vercel/Netlify/GitHub Pages
- Follow their deployment guides
- Get a permanent link to share!

## 💡 Tips

- Test the NO button - it's the fun part! 🏃
- The YES button grows bigger each time NO is avoided
- Works perfectly on mobile phones 📱

## ❓ Troubleshooting

**"npm not found"**
- Install Node.js first

**Port 5173 already in use**
- The app will automatically use another port (5174, 5175, etc.)

**Styles look broken**
- Clear browser cache (Ctrl+Shift+R / Cmd+Shift+R)
- Make sure all files are in the correct folders

---

Enjoy your Valentine's Day! 💝
