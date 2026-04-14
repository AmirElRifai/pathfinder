# PathFinder AI - Frontend Setup & Deployment Guide

## 📋 Overview

This is a **production-ready React + Tailwind CSS** interface for PathFinder AI, a student-focused platform that guides users through a smart questionnaire to discover their ideal academic paths.

### Key Features
- ✨ Modern gradient-forward design with soft animations
- 📱 Mobile-first responsive layout
- 🎯 3-step intuitive user journey
- 🚀 Smooth transitions and micro-interactions
- ♿ Clean, accessible component structure
- 🎨 Customizable color schemes and branding

---

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm create vite@latest pathfinder -- --template react
cd pathfinder
npm install -D tailwindcss postcss autoprefixer
npm install lucide-react
npx tailwindcss init -p
```

### 2. Configure Tailwind

Update `tailwind.config.js`:

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        slate: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
        }
      },
      backdropBlur: {
        'sm': '4px',
      },
    },
  },
  plugins: [],
}
```

### 3. Copy Component

Save the `PathFinder.jsx` component to `src/components/PathFinder.jsx` and import it in `src/App.jsx`:

```jsx
import PathFinder from './components/PathFinder'

function App() {
  return <PathFinder />
}

export default App
```

### 4. Update Global CSS

In `src/index.css`, ensure basic Tailwind imports:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  background-color: #ffffff;
  color: #0f172a;
}
```

### 5. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:5173` to see your app!

---

## 🔧 Customization Guide

### Change Google Form URL

In `PathFinder.jsx`, find the `handleRedirectToForm` function:

```javascript
const handleRedirectToForm = () => {
  setIsLoading(true);
  setTimeout(() => {
    window.location.href = 'YOUR_GOOGLE_FORM_URL_HERE'; // ← Replace this
  }, 1500);
};
```

### Modify Brand/Logo

**Update Navbar:**
```javascript
<span className="font-black text-lg text-slate-900">Your Brand Name</span>
```

**Update Brand Icon:**
Replace the `<Sparkles />` icon with any icon from lucide-react:
```javascript
import { Zap, Star, Rocket, etc. } from 'lucide-react';

// Then use:
<Zap className="w-6 h-6 text-white" />
```

### Customize Colors

Change gradient colors throughout the component:

```javascript
// Current: from-blue-600 to-green-600
// Try: from-purple-600 to-pink-600
// Or: from-indigo-600 to-blue-600

className="bg-gradient-to-r from-blue-600 to-green-600"
```

### Update Copy/Text

Find and replace these key sections:
- Headlines: "Discover Your Ideal Academic Path"
- Subheadings: "Confused about your future?"
- Button text: "Start My Journey"
- How it works steps (4 steps with icons)

### Adjust Timing

Loading screen duration (currently 1500ms):
```javascript
setTimeout(() => {
  window.location.href = 'https://forms.gle/...';
}, 1500); // ← Change this number
```

---

## 🎨 Design System

### Color Palette
- **Primary**: Blue (600) → Green (600)
- **Secondary**: Purple (600), Orange (400)
- **Neutral**: Slate (50-900)
- **Accent**: Cyan, Emerald, Pink

### Typography
- **Display**: Bold/Black weight, 3xl-6xl sizes
- **Body**: Regular weight, lg-base sizes
- **Labels**: Semibold/bold, sm-base sizes

### Spacing
- **Sections**: py-20, px-4
- **Cards**: p-6 to p-8
- **Gaps**: gap-6 to gap-8

### Shadows & Depth
- **Subtle**: shadow-sm
- **Cards**: shadow-lg on hover
- **Interactive**: hover:shadow-2xl with color filter

---

## 📦 Deployment Options

### Option 1: Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

Follow prompts. Your site will be live instantly!

### Option 2: Netlify

```bash
npm run build
# Then drag & drop the 'dist' folder to Netlify
```

Or connect GitHub:
1. Push code to GitHub
2. Connect repo to Netlify
3. Deploy automatically on push

### Option 3: GitHub Pages

```bash
npm install gh-pages --save-dev
```

Update `package.json`:
```json
"homepage": "https://yourusername.github.io/pathfinder",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

Then:
```bash
npm run deploy
```

### Option 4: Docker

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Build & run:
```bash
docker build -t pathfinder .
docker run -p 80:80 pathfinder
```

---

## ✅ Browser Support

- ✅ Chrome/Edge (latest 2 versions)
- ✅ Firefox (latest 2 versions)
- ✅ Safari 14+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

## 🔍 Performance Optimization

### Code Splitting (Optional)

```javascript
import { lazy, Suspense } from 'react';

const ExplanationStep = lazy(() => import('./ExplanationStep'));

// Then wrap with Suspense:
<Suspense fallback={<LoadingStep />}>
  <ExplanationStep />
</Suspense>
```

### Image Optimization

If adding images, use:
```jsx
<img 
  src="hero.webp" 
  alt="Hero" 
  loading="lazy"
  width="1200"
  height="600"
/>
```

### CSS Purging

Tailwind automatically removes unused styles in production. No extra config needed.

---

## 📱 Mobile Optimization

The component is already mobile-first with:
- Responsive grid: `grid-cols-1 md:grid-cols-2`
- Flexible padding: `px-4` on mobile
- Touch-friendly buttons: `py-4 px-8`
- Readable font sizes: `text-base` base, scale up on desktop

Test on:
```bash
npm run dev
# Open DevTools → Device Toolbar (Ctrl+Shift+M)
```

---

## 🐛 Troubleshooting

### Tailwind styles not showing
```bash
# Rebuild Tailwind
npm run build
# Check content paths in tailwind.config.js
```

### Icons not displaying
```bash
# Reinstall lucide-react
npm uninstall lucide-react
npm install lucide-react
```

### Form redirect not working
- Verify Google Form URL is correct
- Check browser console for errors
- Ensure form is publicly accessible

### Animations janky
- Reduce animation complexity in slower browsers
- Use `prefers-reduced-motion`:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}
```

---

## 📊 Analytics Integration

Add Google Analytics:

```javascript
// In App.jsx or root component
import { useEffect } from 'react';

useEffect(() => {
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
  
  // Track button clicks
  window.trackEvent = (name) => {
    gtag('event', name);
  };
}, []);
```

Then in component:
```javascript
onClick={() => {
  window.trackEvent('start_journey');
  handleStartJourney();
}}
```

---

## 🔐 Privacy & Security

✅ This frontend sends no data to external servers
✅ Google Form handles data collection securely
✅ No API keys or sensitive data in frontend code
✅ All data passed directly to Google Forms

For GDPR compliance:
1. Add privacy policy link in footer
2. Add cookie consent banner (if using analytics)
3. Link to your data protection policy

---

## 🎓 Component Architecture

```
PathFinder (Main Container)
├── Navigation
├── Main Content (step-based)
│   ├── WelcomeStep (Hero section)
│   ├── ExplanationStep (How it works)
│   ├── FormRedirectStep (Confirmation)
│   └── LoadingStep (Transition)
├── Footer
└── Global Styles
```

Each step is a self-contained component, making it easy to modify or reorder.

---

## 📝 Version History

- **v1.0.0** (2024-03) - Initial release with full feature set
  - 3-step onboarding flow
  - Animated transitions
  - Mobile-responsive
  - Production-ready code

---

## 📞 Support & Questions

For issues or improvements:
1. Check the **Troubleshooting** section
2. Verify all dependencies are installed
3. Clear node_modules and reinstall if needed
4. Check browser console for error messages

---

## 📄 License

This component is open for use and modification. Feel free to adapt it to your needs!

---

## 🚀 Next Steps

1. ✅ Install dependencies
2. ✅ Update Google Form URL
3. ✅ Customize branding/colors
4. ✅ Test on mobile devices
5. ✅ Deploy to hosting platform
6. ✅ Share with your students!

**Happy coding! 🎉**
