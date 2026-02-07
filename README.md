# 💝 Valentine's Day Interactive App

A modern, beautiful Valentine's Day interactive web application with a fun twist - the "No" button moves away when you try to click it!

## ✨ Features

- 💖 Beautiful gradient background with floating hearts
- 🎯 Interactive "No" button that runs away from cursor
- 📱 Fully responsive design
- 🎉 Confetti celebration on "Yes"
- ⚡ Smooth animations using Framer Motion
- 🎨 Modern, elegant UI with custom fonts

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd valentine-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:5173
```

### Build for Production

To create a production build:
```bash
npm run build
```

To preview the production build:
```bash
npm run preview
```

## 🎨 Customization

### Change the Name
Edit `src/App.jsx` line 52 to change "Manu" to any name:
```jsx
<h1 className="title">Your Name,</h1>
```

### Customize Messages
Edit the `noMessages` array in `src/App.jsx` (lines 13-22) to add your own funny messages.

### Change Colors
Edit CSS variables in `src/index.css` (lines 1-12) to customize the color scheme.

## 🛠️ Technologies Used

- ⚛️ React 18
- ⚡ Vite
- 🎭 Framer Motion (for animations)
- 🎨 Custom CSS with gradients
- 🔤 Google Fonts (Playfair Display & Quicksand)

## 📱 Responsive Design

The app is fully responsive and works beautifully on:
- 📱 Mobile phones
- 📱 Tablets
- 💻 Desktops
- 🖥️ Large screens

## 💡 How It Works

1. **Question Stage**: User sees the Valentine's question with YES and NO buttons
2. **NO Button Interaction**: When hovering over NO, it moves to a random position and shows a message
3. **YES Button**: Grows larger each time NO is avoided
4. **Celebration**: Clicking YES triggers confetti and shows a celebration screen

## 🎭 Animation Details

- Smooth spring animations for card entrance
- Floating hearts with infinite loop
- Heart beat pulse effect
- Button hover and tap effects
- Confetti particle system
- Smooth transitions between stages

## 📄 License

Free to use for personal Valentine's Day wishes! 💕

## 🤝 Contributing

Feel free to customize and share with your loved ones!

---

Made with ❤️ for Valentine's Day
