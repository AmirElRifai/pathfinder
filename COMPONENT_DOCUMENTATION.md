# PathFinder AI - Component Documentation

## 📚 Table of Contents

1. [Component Overview](#component-overview)
2. [Props & State](#props--state)
3. [File Structure](#file-structure)
4. [Customization Examples](#customization-examples)
5. [Advanced Features](#advanced-features)
6. [Testing Guide](#testing-guide)

---

## Component Overview

### What It Does

The `PathFinder` component is a **3-step onboarding flow** that:

1. **Welcome Step**: Introduces the platform with a hero section
2. **Explanation Step**: Details how the AI analysis works (4-step process)
3. **Form Redirect Step**: Confirms user intent before redirecting to Google Form
4. **Loading Step**: Smoothly transitions to the external form

### Architecture

```
PathFinder (Component)
│
├── State Management
│   ├── currentStep (0-2)
│   ├── isLoading (boolean)
│   └── scrollY (number)
│
├── Sub-Components (Nested)
│   ├── HowItWorks() - 4-step grid with icons
│   ├── WelcomeStep() - Hero section with CTA
│   ├── ExplanationStep() - How it works + CTA
│   ├── LoadingStep() - Transition animation
│   └── FormRedirectStep() - Final confirmation
│
├── Event Handlers
│   ├── handleStartJourney() - Move to step 1
│   ├── handleRedirectToForm() - Redirect to Google Form
│   └── handleScroll() - Track scroll position
│
└── Styling & Animations
    ├── Tailwind CSS classes
    ├── Keyframe animations
    └── Gradient backgrounds
```

---

## Props & State

### State Variables

```javascript
const [currentStep, setCurrentStep] = useState(0);
// 0: Welcome, 1: Explanation, 2: Form Redirect
// Changes based on user navigation

const [isLoading, setIsLoading] = useState(false);
// Triggered when user clicks "Start Questionnaire"
// Shows loading animation before redirect

const [scrollY, setScrollY] = useState(0);
// Tracks page scroll (currently unused, ready for parallax effects)
```

### Event Handlers

```javascript
handleStartJourney()
// Called by: "Start My Journey" button
// Action: setCurrentStep(1) + scroll to top
// Effect: Shows explanation screen

handleRedirectToForm()
// Called by: "Start the Questionnaire" button
// Action: Triggers loading animation, then redirects
// Delay: 1500ms for smooth transition effect

handleScroll()
// Called by: window scroll event listener
// Action: Updates scrollY state
// Use case: Ready for parallax/scroll-triggered animations
```

---

## File Structure

### Recommended Project Layout

```
pathfinder-ai/
├── src/
│   ├── components/
│   │   ├── PathFinder.jsx          # Main component (this file)
│   │   ├── HowItWorks.jsx          # (Optional) Extract to separate file
│   │   ├── WelcomeStep.jsx         # (Optional) Extract to separate file
│   │   ├── ExplanationStep.jsx     # (Optional) Extract to separate file
│   │   └── FormRedirectStep.jsx    # (Optional) Extract to separate file
│   ├── styles/
│   │   └── globals.css             # Global animations & styles
│   ├── App.jsx                     # Main app entry
│   ├── index.css                   # Tailwind imports
│   └── main.jsx                    # React render
├── public/
│   └── favicon.ico                 # Your logo
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── package.json
└── README.md
```

---

## Customization Examples

### Example 1: Change Primary Color Scheme

**From Blue/Green to Purple/Pink:**

```javascript
// In WelcomeStep hero section
className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent"

// In CTA buttons
className="bg-gradient-to-r from-purple-600 to-pink-600 hover:shadow-pink-500/40"

// In "How it Works" cards
const steps = [
  {
    color: 'from-purple-400 to-pink-400',    // Changed
    // ... rest of step config
  },
  // ... other steps
];

// Update animations (optional)
<div className="absolute top-20 left-10 w-72 h-72 bg-purple-200 rounded-full" />
<div className="absolute top-40 right-10 w-72 h-72 bg-pink-200 rounded-full" />
```

### Example 2: Add Custom Typography

**Change fonts via Google Fonts:**

```javascript
// In global styles section
<style>{`
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@600;700;900&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap');

  * {
    font-family: 'Plus Jakarta Sans', sans-serif;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: 'Poppins', sans-serif;
    letter-spacing: -0.02em;
  }
`}</style>
```

### Example 3: Add Company Logo

**Replace Sparkles icon in navbar:**

```javascript
// Instead of:
<Sparkles className="w-6 h-6 text-white" />

// Use an image:
<img 
  src="/logo.png" 
  alt="PathFinder" 
  className="w-6 h-6"
/>

// Or an SVG:
<svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
  {/* Your SVG path */}
</svg>
```

### Example 4: Modify the "How It Works" Steps

**Change step descriptions:**

```javascript
const steps = [
  {
    number: '01',
    title: 'Your Title Here',                    // Change
    description: 'Your description here',        // Change
    icon: Brain,                                 // Change icon
    color: 'from-blue-400 to-cyan-400',         // Change color
  },
  // ... more steps
];
```

**Add more steps (5+ instead of 4):**

```javascript
const steps = [
  // ... existing 4 steps ...
  {
    number: '05',
    title: 'Continuous Growth',
    description: 'Keep refining your path as you discover new interests',
    icon: TrendingUp,  // New icon
    color: 'from-indigo-400 to-blue-400',
  },
];

// Update grid from 4 columns to 5 (optional):
// className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
```

### Example 5: Add Testimonials Section

**Insert before Form Redirect Step:**

```javascript
// Add to component
const TestimonialsSection = () => (
  <div className="py-16 bg-slate-50">
    <div className="max-w-5xl mx-auto px-4">
      <h2 className="text-3xl font-bold text-center mb-12">
        What Students Say
      </h2>
      <div className="grid md:grid-cols-3 gap-6">
        {[
          {
            name: 'Sarah M.',
            role: 'Engineering Major',
            quote: 'PathFinder helped me realize I wanted to study renewable energy!'
          },
          {
            name: 'Alex K.',
            role: 'Business Student',
            quote: 'The recommendations were spot-on. Started my internship 2 months later.'
          },
          {
            name: 'Jordan L.',
            role: 'Pre-Med Student',
            quote: 'Finally confident about my future direction. Highly recommend!'
          },
        ].map((testimonial, idx) => (
          <div key={idx} className="bg-white rounded-xl p-6 shadow-md">
            <p className="text-slate-600 mb-4 italic">"{testimonial.quote}"</p>
            <p className="font-bold text-slate-900">{testimonial.name}</p>
            <p className="text-sm text-slate-500">{testimonial.role}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);
```

### Example 6: Add Multi-Language Support

```javascript
// Create i18n configuration
const messages = {
  en: {
    hero_title: 'Discover Your Ideal Academic Path',
    hero_subtitle: 'Confused about your future?',
    button_start: 'Start My Journey',
    // ... more strings
  },
  es: {
    hero_title: 'Descubre Tu Camino Académico Ideal',
    hero_subtitle: '¿Confundido sobre tu futuro?',
    button_start: 'Inicia Mi Viaje',
    // ... more strings
  },
};

// Use in component
const [language, setLanguage] = useState('en');
const t = (key) => messages[language][key];

// In JSX:
<h1>{t('hero_title')}</h1>
<button>{t('button_start')}</button>
```

---

## Advanced Features

### Feature 1: Add Analytics Tracking

```javascript
// Track user progress through steps
const handleStartJourney = () => {
  // Google Analytics
  if (window.gtag) {
    gtag('event', 'pathfinder_step_1_viewed');
  }
  
  setCurrentStep(1);
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

const handleRedirectToForm = () => {
  if (window.gtag) {
    gtag('event', 'form_submission_started');
  }
  
  setIsLoading(true);
  setTimeout(() => {
    window.location.href = 'https://forms.gle/...';
  }, 1500);
};
```

### Feature 2: Add Back-End Integration

**If you add a backend later:**

```javascript
const handleRedirectToForm = async () => {
  setIsLoading(true);
  
  try {
    // Call your API to save user session
    const response = await fetch('/api/sessions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        timestamp: new Date(),
        referrer: document.referrer,
      }),
    });
    
    const { sessionId } = await response.json();
    
    // Redirect with session ID as param
    window.location.href = `https://forms.gle/...?session=${sessionId}`;
  } catch (error) {
    console.error('Error creating session:', error);
    setIsLoading(false);
    // Show error message to user
  }
};
```

### Feature 3: Add Dark Mode Toggle

```javascript
const [isDark, setIsDark] = useState(false);

// In Navigation
<button 
  onClick={() => setIsDark(!isDark)}
  className="text-sm font-semibold"
>
  {isDark ? '☀️' : '🌙'}
</button>

// Wrap main content
<div className={isDark ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}>
  {/* All content */}
</div>

// Update component backgrounds conditionally
className={`${isDark ? 'bg-slate-800' : 'bg-white'}`}
```

### Feature 4: Add Email Opt-In

**Before Form Redirect:**

```javascript
const [email, setEmail] = useState('');

// In FormRedirectStep
<div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-6">
  <label className="text-sm font-bold text-slate-900 block mb-2">
    Get updates on your progress
  </label>
  <input
    type="email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    placeholder="your@email.com"
    className="w-full px-4 py-2 rounded-lg border border-slate-300 mb-2"
  />
  <p className="text-xs text-slate-600">
    We'll send you insights about your academic path
  </p>
</div>

// Modify redirect handler
const handleRedirectToForm = async () => {
  if (email) {
    // Save email to your backend
    await fetch('/api/emails', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  }
  
  setIsLoading(true);
  setTimeout(() => {
    window.location.href = 'https://forms.gle/...';
  }, 1500);
};
```

### Feature 5: Keyboard Navigation

```javascript
useEffect(() => {
  const handleKeyPress = (e) => {
    // Spacebar or Enter to advance
    if ((e.key === ' ' || e.key === 'Enter') && e.target === document.body) {
      e.preventDefault();
      if (currentStep === 0) handleStartJourney();
      else if (currentStep === 1) setCurrentStep(2);
    }
    
    // Escape to go back
    if (e.key === 'Escape' && currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  window.addEventListener('keydown', handleKeyPress);
  return () => window.removeEventListener('keydown', handleKeyPress);
}, [currentStep]);
```

---

## Testing Guide

### Manual Testing Checklist

```markdown
## Step 1: Welcome Screen
- [ ] Hero text visible and readable
- [ ] "Start My Journey" button clickable
- [ ] Gradient animation smooth
- [ ] Trust indicators display (2-3 min, Free, AI-Powered)
- [ ] Mobile view stacks properly

## Step 2: Explanation Screen
- [ ] "How it Works" cards visible
- [ ] 4 cards render with correct icons
- [ ] Hover effects work (translate, shadow)
- [ ] "Proceed to Questionnaire" button works
- [ ] Back button returns to welcome

## Step 3: Form Redirect Screen
- [ ] Checklist items visible
- [ ] "Start Questionnaire" button ready
- [ ] Back button works
- [ ] Form redirects on click

## Step 4: Loading Screen
- [ ] Appears between step 2 and form redirect
- [ ] Loading animation visible
- [ ] Progress bar fills
- [ ] Redirects to Google Form after 1.5s

## General
- [ ] Navbar logo + back button work
- [ ] Footer visible on all pages
- [ ] No console errors
- [ ] Mobile responsive (<640px, <1024px)
- [ ] All links open correctly
```

### Browser Testing

```bash
# Test on multiple browsers
Firefox DevTools: F12
Chrome DevTools: Ctrl+Shift+I (Windows) or Cmd+Option+I (Mac)
Safari DevTools: Cmd+Option+I

# Mobile testing
Chrome DevTools Device Toolbar: Ctrl+Shift+M (Windows) or Cmd+Shift+M (Mac)

# Test these devices:
- iPhone 12 (390x844)
- iPhone 14 Pro (393x852)
- Samsung Galaxy S21 (360x800)
- iPad (768x1024)
- iPad Pro (1024x1366)
```

### Performance Testing

```javascript
// Check Core Web Vitals
// In browser console:
console.log(new PerformanceObserver(list => {
  for (const entry of list.getEntries()) {
    console.log('LCP:', entry);
  }
}).observe({entryTypes: ['largest-contentful-paint']})
);

// Lighthouse audit in DevTools
// DevTools > Lighthouse > Generate report
```

### Unit Test Example (Jest + React Testing Library)

```javascript
import { render, screen, fireEvent } from '@testing-library/react';
import PathFinder from './PathFinder';

describe('PathFinder Component', () => {
  test('renders welcome step on initial load', () => {
    render(<PathFinder />);
    expect(screen.getByText(/Discover Your Ideal Academic Path/i)).toBeInTheDocument();
  });

  test('navigates to explanation step on button click', () => {
    render(<PathFinder />);
    const button = screen.getByRole('button', { name: /Start My Journey/i });
    fireEvent.click(button);
    expect(screen.getByText(/Here's How It Works/i)).toBeInTheDocument();
  });

  test('shows loading screen when submitting form', () => {
    render(<PathFinder />);
    // Navigate to form step
    fireEvent.click(screen.getByRole('button', { name: /Start My Journey/i }));
    fireEvent.click(screen.getByRole('button', { name: /Proceed to Questionnaire/i }));
    fireEvent.click(screen.getByRole('button', { name: /Start the Questionnaire/i }));
    
    expect(screen.getByText(/Opening Your Form/i)).toBeInTheDocument();
  });
});
```

---

## Performance Optimization Tips

### 1. Image Optimization
```javascript
// Use WebP format where possible
<picture>
  <source srcSet="hero.webp" type="image/webp" />
  <img src="hero.png" alt="Hero" loading="lazy" />
</picture>
```

### 2. Lazy Load Components
```javascript
import { lazy, Suspense } from 'react';

const ExplanationStep = lazy(() => import('./steps/ExplanationStep'));

// Use with Suspense:
<Suspense fallback={<LoadingStep />}>
  {currentStep === 1 && <ExplanationStep />}
</Suspense>
```

### 3. Memoize Components
```javascript
const HowItWorks = React.memo(() => {
  // Component only re-renders if props change
});
```

### 4. Reduce Animation Complexity
```javascript
// For users with `prefers-reduced-motion`
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}
```

---

## Troubleshooting Reference

| Issue | Solution |
|-------|----------|
| Tailwind styles not applied | Run `npm run build`, check `tailwind.config.js` content paths |
| Icons not showing | Reinstall lucide-react: `npm install lucide-react` |
| Animations stuttering | Reduce animation count, use `will-change` CSS property |
| Form redirect failing | Verify Google Form URL is public and correct |
| Layout broken on mobile | Check media queries, test in device toolbar |
| Dark mode not working | Ensure `prefers-color-scheme` is set in CSS |

---

## Additional Resources

- 📚 [Tailwind CSS Docs](https://tailwindcss.com/docs)
- 🎨 [Lucide React Icons](https://lucide.dev)
- ⚛️ [React Hooks Documentation](https://react.dev/reference/react/hooks)
- 🚀 [Vite Documentation](https://vitejs.dev)
- 📱 [Responsive Design Guide](https://web.dev/responsive-web-design-basics/)

---

**Last Updated**: March 2024 | **Version**: 1.0.0
