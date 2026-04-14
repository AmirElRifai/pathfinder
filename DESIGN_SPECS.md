# PathFinder AI - Design Specifications & Style Guide

## 📐 Design System Overview

This document outlines the complete design system used in PathFinder AI, enabling consistent and beautiful interfaces across all screens.

---

## 🎨 Color Palette

### Primary Gradients

**Blue → Green** (Main gradient)
```
from: #2563eb (Blue 600)
to: #16a34a (Green 600)
```
Used for: CTA buttons, section backgrounds, accent elements

**Purple → Pink** (Alternative)
```
from: #9333ea (Purple 600)
to: #ec4899 (Pink 600)
```
Used for: Secondary accents, gradient text

**Orange → Red** (Energetic)
```
from: #ea580c (Orange 600)
to: #dc2626 (Red 600)
```
Used for: Attention-grabbing elements

### Neutral Colors (Slate)

| Name | Value | Hex | Use |
|------|-------|-----|-----|
| 50 | Lightest | #f8fafc | Backgrounds |
| 100 | Very Light | #f1f5f9 | Subtle backgrounds |
| 200 | Light | #e2e8f0 | Borders |
| 300 | Light-Mid | #cbd5e1 | Disabled states |
| 400 | Mid | #94a3b8 | Secondary text |
| 500 | Medium | #64748b | Secondary text |
| 600 | Medium-Dark | #475569 | Body text |
| 700 | Dark | #334155 | Headings |
| 800 | Very Dark | #1e293b | Strong emphasis |
| 900 | Darkest | #0f172a | Maximum contrast |

### Semantic Colors

```css
--success: #16a34a (Green 600)
--warning: #ea580c (Orange 600)
--danger: #dc2626 (Red 600)
--info: #2563eb (Blue 600)
```

### Color Accessibility

- Text on light background: Use 700+ (dark)
- Text on dark background: Use 50-100 (light)
- Minimum contrast ratio: 4.5:1 for normal text
- All gradients tested for WCAG AA compliance

---

## 🔤 Typography

### Font Stack

```css
font-family: 'Inter', system-ui, -apple-system, sans-serif;
```

**Inter** - Clean, modern, excellent readability at all sizes
**System fonts** - Fallback for fast loading

### Type Scale

| Usage | Size | Weight | Line Height | Letter Spacing |
|-------|------|--------|-------------|----------------|
| **h1** (Hero) | 3.75rem (60px) | 900 | 1.2 | -0.02em |
| **h2** (Section) | 2.25rem (36px) | 900 | 1.3 | -0.02em |
| **h3** (Card) | 1.25rem (20px) | 700 | 1.4 | 0 |
| **h4** (Subheading) | 1rem (16px) | 600 | 1.5 | 0 |
| **Body Large** | 1.125rem (18px) | 400 | 1.6 | 0 |
| **Body** | 1rem (16px) | 400 | 1.6 | 0 |
| **Body Small** | 0.875rem (14px) | 400 | 1.5 | 0 |
| **Label** | 0.75rem (12px) | 600 | 1.5 | 0.05em |

### Font Weights Used

- **400**: Body text, descriptions
- **500**: Small emphasis, labels
- **600**: Subheadings, strong text
- **700**: Card titles, emphasis
- **900**: Main headlines, hero text

### Responsive Typography

**Mobile (< 640px)**
- h1: 1.875rem (30px)
- h2: 1.5rem (24px)
- Body: 0.875rem (14px)

**Desktop (≥ 640px)**
- h1: 3.75rem (60px)
- h2: 2.25rem (36px)
- Body: 1rem (16px)

---

## 📏 Spacing System

### Base Unit: 4px

Multiples are used throughout for consistency:

```
4px   (0.25rem)  - xs
8px   (0.5rem)   - sm
12px  (0.75rem)  - md
16px  (1rem)     - base (default)
24px  (1.5rem)   - lg
32px  (2rem)     - xl
48px  (3rem)     - 2xl
64px  (4rem)     - 3xl
80px  (5rem)     - 4xl
96px  (6rem)     - 5xl
```

### Padding

**Containers**
- Small sections: `p-4` (mobile), `p-6` (desktop)
- Medium sections: `p-6` (mobile), `p-8` (desktop)
- Large sections: `p-8` (mobile), `p-12` (desktop)

**Cards**
- Standard: `p-6`
- Compact: `p-4`
- Spacious: `p-8`

### Margins

**Between sections**: `my-12` to `my-20` (48px to 80px)
**Between elements**: `mb-4` to `mb-8` (16px to 32px)
**Between text lines**: `mb-2` to `mb-4` (8px to 16px)

---

## 📦 Component Sizing

### Buttons

**Large (CTA)**
```css
padding: 1rem 2rem (16px 32px)
height: 56px
border-radius: 9999px (full)
font-size: 1.125rem (18px)
font-weight: 700
```

**Medium (Standard)**
```css
padding: 0.75rem 1.5rem (12px 24px)
height: 44px
border-radius: 8px
font-size: 1rem (16px)
font-weight: 600
```

**Small (Tertiary)**
```css
padding: 0.5rem 1rem (8px 16px)
height: 32px
border-radius: 6px
font-size: 0.875rem (14px)
font-weight: 600
```

### Cards

**Typical card**
```css
border-radius: 1rem (16px)
padding: 1.5rem (24px)
background: rgba(255, 255, 255, 0.6)
backdrop-filter: blur(0.5rem)
border: 1px solid rgba(255, 255, 255, 0.2)
box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1)
```

### Input Fields

```css
height: 44px
padding: 0.75rem 1rem (12px 16px)
border-radius: 0.5rem (8px)
border: 1px solid #e2e8f0
font-size: 1rem (16px)
```

### Icons

- **Navigation**: 24px (w-6, h-6)
- **Cards**: 28px (w-7, h-7)
- **Buttons**: 20px (w-5, h-5)
- **Decorative**: 32px+ (w-8+ h-8+)

---

## 🎭 Shadows & Depth

### Shadow Hierarchy

**Subtle (Cards, default)**
```css
box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
```

**Medium (Hover states)**
```css
box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
```

**Strong (Modals, elevated)**
```css
box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
```

**Glow (Interactive elements)**
```css
box-shadow: 0 0 20px rgba(59, 130, 246, 0.4);
```

### Backdrop Blur

```css
backdrop-filter: blur(0.5rem);  /* Subtle */
backdrop-filter: blur(0.75rem); /* Medium */
backdrop-filter: blur(1rem);    /* Strong */
```

---

## ✨ Animations & Transitions

### Timing

```css
fast:    150ms  (hover effects, subtle changes)
normal:  300ms  (modal opens, state changes)
slow:    500ms  (page transitions, large moves)
verySlow: 1000ms+ (loading states, complex sequences)
```

### Easing Functions

```css
ease-in-out:  Smooth, natural (default)
ease-in:      Builds momentum (entering)
ease-out:     Decelerates (exiting)
cubic-bezier(0.34, 1.56, 0.64, 1): Spring effect
```

### Key Animations

**fadeInUp** (Elements appearing from below)
```css
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
duration: 600ms
```

**blob** (Organic floating)
```css
@keyframes blob {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(30px, -50px) scale(1.1); }
  66% { transform: translate(-20px, 20px) scale(0.9); }
}
duration: 7s (infinite)
```

**progress** (Loading bar fill)
```css
@keyframes progress {
  from { width: 0%; }
  to { width: 100%; }
}
duration: 1.5s
```

### Micro-interactions

**Button Hover**
```css
transform: scale(1.05);
box-shadow: 0 20px 25px rgba(59, 130, 246, 0.4);
transition-duration: 300ms;
```

**Button Active**
```css
transform: scale(0.95);
transition-duration: 100ms;
```

**Card Hover**
```css
transform: translateY(-8px);
box-shadow: 0 20px 25px rgba(0, 0, 0, 0.1);
transition-duration: 500ms;
```

---

## 📐 Layout Grid

### Container Sizes

```css
max-w-sm:   640px   (max)
max-w-md:   768px   (max)
max-w-lg:   1024px  (max)
max-w-2xl:  1280px  (max)
max-w-4xl:  1536px  (max)
max-w-5xl:  1792px  (max)
max-w-7xl:  2560px  (max, preferred)
```

### Column Layouts

**Two Column** (Equal)
```css
grid-cols-1 md:grid-cols-2
gap-6 md:gap-8
```

**Three Column** (Services, features)
```css
grid-cols-1 md:grid-cols-2 lg:grid-cols-3
gap-6 md:gap-8
```

**Four Column** (Cards, gallery)
```css
grid-cols-1 md:grid-cols-2 lg:grid-cols-4
gap-4 md:gap-6
```

### Responsive Breakpoints

```css
mobile:    < 640px   (sm)
tablet:    640px     (md)
desktop:   1024px    (lg)
widescreen: 1280px   (xl)
ultrawide: 1536px    (2xl)
```

---

## 🎯 Interactive States

### Button States

| State | Background | Opacity | Transform | Shadow |
|-------|-----------|---------|-----------|--------|
| Default | Gradient | 100% | scale(1) | Normal |
| Hover | Gradient | 100% | scale(1.05) | Glow |
| Active | Darker | 100% | scale(0.95) | Normal |
| Disabled | Gray 300 | 50% | scale(1) | None |
| Focus | Gradient | 100% | scale(1) | Ring |

### Form States

```css
default: border-slate-300
focus:   border-blue-600, ring-2, ring-blue-100
valid:   border-green-600
error:   border-red-600, ring-2, ring-red-100
disabled: border-slate-200, bg-slate-50
```

---

## 📱 Responsive Design

### Mobile-First Approach

All styles default to mobile, then enhanced for larger screens:

```css
/* Mobile first */
.element {
  padding: 1rem;
  font-size: 0.875rem;
}

/* Tablet and up */
@media (min-width: 640px) {
  .element {
    padding: 1.5rem;
    font-size: 1rem;
  }
}

/* Desktop and up */
@media (min-width: 1024px) {
  .element {
    padding: 2rem;
    font-size: 1.125rem;
  }
}
```

### Responsive Utilities Used

```css
sm: 640px    → md:class-name
md: 768px    → md:class-name
lg: 1024px   → lg:class-name
xl: 1280px   → xl:class-name
2xl: 1536px  → 2xl:class-name
```

---

## ♿ Accessibility

### Color Contrast

All text meets WCAG AA standards minimum:
- Normal text: 4.5:1 contrast ratio
- Large text (18px+): 3:1 contrast ratio

### Keyboard Navigation

- Tab order follows visual flow
- Focus visible on all interactive elements
- Outline: 2px solid blue (600) with 2px offset

### ARIA & Semantics

```html
<!-- Use semantic HTML -->
<button>Click me</button>
<nav>Navigation</nav>
<main>Main content</main>
<article>Article</article>
<section>Section</section>

<!-- Add ARIA where needed -->
<div role="progressbar" aria-valuenow="50"></div>
<button aria-label="Close menu">X</button>
```

### Reduced Motion Support

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}
```

---

## 🌙 Dark Mode (Future)

### Dark Palette

If implementing dark mode:

```css
background:     #0f172a (slate-900)
surface:        #1e293b (slate-800)
text-primary:   #f8fafc (slate-50)
text-secondary: #cbd5e1 (slate-300)
border:         #334155 (slate-700)
accent:         #3b82f6 (blue-500, slightly lighter)
```

---

## 📊 Performance Targets

- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1
- **Time to Interactive**: < 3s
- **Bundle Size**: < 100KB gzipped

### Optimization Techniques

1. Use CSS Grid/Flexbox (no floats)
2. Use `will-change` for animated elements
3. Lazy load images
4. Minimize animations on mobile
5. Use hardware acceleration (transform, opacity)

---

## 🎨 Design Tokens (CSS Variables)

For easy customization:

```css
:root {
  /* Colors */
  --color-primary: #2563eb;
  --color-primary-light: #dbeafe;
  --color-secondary: #16a34a;
  --color-neutral-50: #f8fafc;
  --color-neutral-900: #0f172a;

  /* Spacing */
  --spacing-xs: 0.25rem;
  --spacing-sm: 0.5rem;
  --spacing-base: 1rem;
  --spacing-lg: 1.5rem;
  --spacing-xl: 2rem;

  /* Typography */
  --font-family: 'Inter', system-ui, sans-serif;
  --font-size-base: 1rem;
  --font-weight-regular: 400;
  --font-weight-bold: 700;

  /* Timing */
  --transition-fast: 150ms ease-in-out;
  --transition-normal: 300ms ease-in-out;
  --transition-slow: 500ms ease-in-out;

  /* Shadows */
  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --shadow-md: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
}
```

---

## 📋 Component Patterns

### Card Pattern

```jsx
<div className="rounded-2xl bg-white/60 backdrop-blur-sm border border-white/20 p-6 hover:shadow-xl hover:-translate-y-2 transition-all duration-500">
  {/* Content */}
</div>
```

### Button Pattern

```jsx
<button className="px-8 py-4 rounded-full font-bold text-white bg-gradient-to-r from-blue-600 to-green-600 hover:shadow-2xl hover:shadow-blue-500/40 transition-all duration-500 hover:scale-105 active:scale-95">
  Click Me
</button>
```

### Section Pattern

```jsx
<section className="py-20 px-4 bg-gradient-to-b from-slate-50 to-white">
  <div className="max-w-5xl mx-auto">
    {/* Content */}
  </div>
</section>
```

---

## 🔍 QA Checklist

Before shipping, verify:

- [ ] All text is legible (4.5:1 contrast)
- [ ] All buttons are at least 44px tall
- [ ] Animations respect `prefers-reduced-motion`
- [ ] Mobile layout stacks properly
- [ ] All interactive elements have visible focus
- [ ] Images have alt text
- [ ] Forms have proper labels
- [ ] Links are underlined or clearly distinguished
- [ ] Page loads in < 3 seconds
- [ ] No console errors or warnings

---

## 📚 Design File Resources

When creating mockups or assets:

1. **Figma**: Use Tailwind CSS plugin for consistency
2. **Colors**: Reference the color palette section
3. **Typography**: Use Inter font
4. **Spacing**: Use 4px base unit
5. **Icons**: Use lucide-react for web, same set for mockups

---

## 🎯 Design Philosophy

PathFinder AI follows these design principles:

1. **Student-First**: Friendly, encouraging, never corporate
2. **Clarity**: Clear hierarchy, obvious CTAs
3. **Performance**: Fast, smooth, responsive
4. **Accessibility**: Inclusive design for all users
5. **Consistency**: Cohesive across all screens
6. **Delight**: Subtle animations and micro-interactions

---

**Last Updated**: March 2024 | **Version**: 1.0.0
