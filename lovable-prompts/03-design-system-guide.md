# Design System Guide
## PropertyLearn UI/UX Specifications

> **Complete design system for consistent UI across all Lovable prompts**

---

## 🎨 **Color Palette**

### Primary Colors
```css
--primary: #1e40af;           /* Deep Blue - Trust & Professionalism */
--primary-foreground: #ffffff; /* White text on primary */
--primary-light: #3b82f6;     /* Lighter blue for hover states */
--primary-dark: #1e3a8a;      /* Darker blue for active states */
```

### Secondary Colors
```css
--secondary: #64748b;         /* Slate Gray - Subtle text & borders */
--secondary-foreground: #ffffff; /* White text on secondary */
--secondary-light: #94a3b8;   /* Light gray for disabled states */
--secondary-dark: #475569;    /* Dark gray for emphasis */
```

### Accent Colors
```css
--accent: #10b981;            /* Emerald Green - Success & Progress */
--accent-foreground: #ffffff; /* White text on accent */
--accent-light: #34d399;     /* Light green for hover states */
--accent-dark: #059669;      /* Dark green for active states */
```

### Background Colors
```css
--background: #ffffff;        /* Primary background */
--background-muted: #f8fafc;  /* Subtle background sections */
--background-subtle: #f1f5f9; /* Cards and subtle elements */
```

### Status Colors
```css
--success: #10b981;          /* Success states */
--warning: #f59e0b;          /* Warning states */
--error: #ef4444;            /* Error states */
--info: #3b82f6;             /* Information states */
```

### Text Colors
```css
--text-primary: #0f172a;     /* Main text color */
--text-secondary: #64748b;   /* Secondary text */
--text-muted: #94a3b8;       /* Muted text */
--text-light: #cbd5e1;       /* Light text on dark backgrounds */
```

---

## 📝 **Typography**

### Font Family
```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
```

### Font Sizes & Weights
```css
/* Headings */
--text-4xl: 2.25rem;    /* 36px - Main page titles */
--text-3xl: 1.875rem;   /* 30px - Section titles */
--text-2xl: 1.5rem;     /* 24px - Card titles */
--text-xl: 1.25rem;     /* 20px - Subheadings */
--text-lg: 1.125rem;    /* 18px - Large text */

/* Body Text */
--text-base: 1rem;      /* 16px - Base text */
--text-sm: 0.875rem;    /* 14px - Small text */
--text-xs: 0.75rem;     /* 12px - Captions */

/* Font Weights */
--font-light: 300;
--font-normal: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;
```

### Typography Scale Usage
- **Hero Headings**: 4xl, font-bold
- **Page Titles**: 3xl, font-bold
- **Section Headers**: 2xl, font-semibold
- **Card Titles**: xl, font-semibold
- **Body Text**: base, font-normal
- **Captions**: sm, font-normal
- **Labels**: sm, font-medium

---

## 🏗️ **Spacing System**

### Base Unit: 4px (0.25rem)
```css
--space-1: 0.25rem;    /* 4px */
--space-2: 0.5rem;     /* 8px */
--space-3: 0.75rem;    /* 12px */
--space-4: 1rem;       /* 16px */
--space-5: 1.25rem;    /* 20px */
--space-6: 1.5rem;     /* 24px */
--space-8: 2rem;       /* 32px */
--space-10: 2.5rem;    /* 40px */
--space-12: 3rem;      /* 48px */
--space-16: 4rem;      /* 64px */
--space-20: 5rem;      /* 80px */
--space-24: 6rem;      /* 96px */
```

### Component Spacing Guidelines
- **Button Padding**: py-2 px-4 (8px 16px)
- **Card Padding**: p-6 (24px)
- **Section Margins**: mb-8 or mb-12 (32px or 48px)
- **Element Spacing**: space-y-4 (16px between elements)
- **Grid Gaps**: gap-4 or gap-6 (16px or 24px)

---

## 🎯 **Component Specifications**

### Buttons
```css
/* Primary Button */
.btn-primary {
  background: var(--primary);
  color: var(--primary-foreground);
  padding: 0.5rem 1rem;
  border-radius: 0.375rem;
  font-weight: 500;
  transition: all 0.2s ease;
}

.btn-primary:hover {
  background: var(--primary-light);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(30, 64, 175, 0.3);
}

/* Secondary Button */
.btn-secondary {
  background: transparent;
  color: var(--primary);
  border: 1px solid var(--primary);
  padding: 0.5rem 1rem;
  border-radius: 0.375rem;
  font-weight: 500;
}

/* Button Sizes */
.btn-sm { padding: 0.375rem 0.75rem; font-size: 0.875rem; }
.btn-lg { padding: 0.75rem 1.5rem; font-size: 1.125rem; }
```

### Cards
```css
.card {
  background: white;
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e2e8f0;
  transition: all 0.2s ease;
}

.card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transform: translateY(-2px);
}

.card-header {
  padding: 1.5rem 1.5rem 0;
}

.card-content {
  padding: 1.5rem;
}
```

### Progress Indicators
```css
.progress-bar {
  background: #e2e8f0;
  height: 0.5rem;
  border-radius: 0.25rem;
  overflow: hidden;
}

.progress-fill {
  background: linear-gradient(90deg, var(--accent), var(--accent-light));
  height: 100%;
  transition: width 0.3s ease;
}
```

### Badges
```css
.badge-beginner { 
  background: #dcfce7; 
  color: #166534; 
  border: 1px solid #bbf7d0; 
}

.badge-intermediate { 
  background: #fef3c7; 
  color: #92400e; 
  border: 1px solid #fde68a; 
}

.badge-advanced { 
  background: #fee2e2; 
  color: #991b1b; 
  border: 1px solid #fecaca; 
}
```

---

## 📐 **Layout Guidelines**

### Container Widths
```css
--container-sm: 640px;
--container-md: 768px;
--container-lg: 1024px;
--container-xl: 1280px;
--container-2xl: 1536px;
```

### Grid System
- **Mobile**: 1 column, full width
- **Tablet**: 2 columns, gap-4 or gap-6
- **Desktop**: 3-4 columns, gap-6 or gap-8
- **Large Desktop**: Up to 6 columns for smaller cards

### Responsive Breakpoints
```css
@media (min-width: 640px) { /* sm */ }
@media (min-width: 768px) { /* md */ }
@media (min-width: 1024px) { /* lg */ }
@media (min-width: 1280px) { /* xl */ }
@media (min-width: 1536px) { /* 2xl */ }
```

---

## 🎭 **Component States**

### Interactive States
```css
/* Hover States */
.hover-lift:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

/* Focus States */
.focus-ring:focus {
  outline: 2px solid var(--primary);
  outline-offset: 2px;
}

/* Active States */
.active-scale:active {
  transform: scale(0.98);
}

/* Disabled States */
.disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
```

### Loading States
```css
.loading-skeleton {
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
}

@keyframes loading {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
```

---

## 🎬 **Animation Guidelines**

### Timing Functions
```css
--ease-in: cubic-bezier(0.4, 0.0, 1, 1);
--ease-out: cubic-bezier(0.0, 0.0, 0.2, 1);
--ease-in-out: cubic-bezier(0.4, 0.0, 0.2, 1);
```

### Animation Durations
- **Micro-interactions**: 150ms
- **Small components**: 200ms
- **Large components**: 300ms
- **Page transitions**: 400ms
- **Complex animations**: 500ms+

### Common Animations
```css
.fade-in {
  animation: fadeIn 0.3s ease-out;
}

.slide-up {
  animation: slideUp 0.3s ease-out;
}

.scale-in {
  animation: scaleIn 0.2s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from { transform: translateY(20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

@keyframes scaleIn {
  from { transform: scale(0.9); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}
```

---

## 📱 **Mobile-First Guidelines**

### Touch Targets
- **Minimum size**: 44px × 44px
- **Recommended**: 48px × 48px
- **Spacing**: 8px minimum between touch targets

### Mobile Typography
```css
/* Mobile adjustments */
@media (max-width: 768px) {
  .text-4xl { font-size: 2rem; }    /* 32px */
  .text-3xl { font-size: 1.75rem; } /* 28px */
  .text-2xl { font-size: 1.5rem; }  /* 24px */
}
```

### Mobile Spacing
```css
/* Reduce spacing on mobile */
@media (max-width: 768px) {
  .container { padding: 1rem; }
  .card { margin-bottom: 1rem; }
  .section-spacing { margin-bottom: 2rem; }
}
```

---

## 🎨 **Icon System**

### Icon Library: Lucide React
```javascript
// Common icons for property learning platform
import {
  BookOpen,        // Courses, Learning
  Play,           // Video, Lessons
  User,           // Profile, Account
  Award,          // Achievements, Certificates
  TrendingUp,     // Progress, Growth
  Clock,          // Duration, Time
  CheckCircle,    // Completion, Success
  Star,           // Rating, Favorites
  Home,           // Dashboard, Main
  Settings,       // Configuration
  Search,         // Search functionality
  Filter,         // Filtering options
  Calendar,       // Schedule, Dates
  BarChart3,      // Analytics, Progress
  Flame           // Streaks, Hot content
} from 'lucide-react'
```

### Icon Usage Guidelines
- **Size**: 16px (sm), 20px (base), 24px (lg)
- **Color**: Inherit from parent or use semantic colors
- **Spacing**: 8px margin from text
- **Accessibility**: Always include aria-labels

---

## ♿ **Accessibility Standards**

### Color Contrast
- **Normal text**: 4.5:1 minimum contrast ratio
- **Large text**: 3:1 minimum contrast ratio
- **UI components**: 3:1 minimum contrast ratio

### Focus Management
- **Visible focus indicators** on all interactive elements
- **Logical tab order** through page content
- **Skip links** for main content areas

### Screen Reader Support
```html
<!-- Proper semantic HTML -->
<h1>Page Title</h1>
<nav aria-label="Main navigation">
<main role="main">
<button aria-label="Play video lesson">
<img alt="Course thumbnail: Property Investment Basics">
<form aria-labelledby="form-title">
```

### ARIA Labels
- **aria-label**: Short descriptions for buttons/links
- **aria-labelledby**: Reference to heading IDs
- **aria-describedby**: Additional descriptions
- **role**: Clarify element purposes when needed

---

## 🎯 **Brand Guidelines**

### Logo Usage
- **Primary Logo**: "PropertyLearn" with book/house icon
- **Minimum size**: 120px wide
- **Clear space**: 16px on all sides
- **Color versions**: Full color, white, dark

### Voice & Tone
- **Professional** but approachable
- **Educational** and supportive
- **Encouraging** progress and growth
- **Clear** and concise communication

### Imagery Style
- **Property/real estate themed** photographs
- **Modern, clean** compositions
- **Consistent color grading** (slightly warm)
- **Professional quality** images only

---

## 📋 **Component Checklist**

Before implementing any component, ensure:
- ✅ Follows color palette
- ✅ Uses correct typography scale
- ✅ Includes all interactive states
- ✅ Is fully responsive (mobile-first)
- ✅ Meets accessibility standards
- ✅ Has proper loading states
- ✅ Includes appropriate animations
- ✅ Uses consistent spacing
- ✅ Handles error states gracefully

This design system ensures consistency across your entire PropertyLearn platform! 🎨