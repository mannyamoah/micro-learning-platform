# SIMPLIFIED MVP - Lovable UI/UX Design Prompts
## Property Investment Micro-Learning Platform (24-Hour MVP Version)

> **Instructions**: Use these prompts sequentially in Lovable for the SIMPLIFIED MVP version. This version focuses only on core features: course list, lesson player, basic progress, and simple auth.

---

## 🎯 **PROMPT 1: MVP Project Setup & Design System**

Create a simplified property investment learning platform called "PropertyLearn" for rapid 24-hour MVP deployment. Use this clean design system:

**Design System:**
- **Primary Color**: Deep blue (#1e40af) - represents trust and professionalism
- **Secondary Color**: Slate gray (#64748b) - for text and subtle elements  
- **Accent Color**: Emerald green (#10b981) - for success states and progress
- **Background**: Clean white (#ffffff) with subtle gray sections (#f1f5f9)
- **Typography**: Inter font family, modern and readable
- **Component Style**: Clean, modern cards with subtle shadows
- **Border Radius**: 8px for cards, 6px for buttons

**MVP Scope - ONLY Include:**
- Homepage with course grid
- Course detail pages  
- Simple lesson player
- Basic login/register forms
- Clean navigation header

**DO NOT Include:** Dashboard, analytics, achievements, certificates, user profiles, progress tracking, or complex features.

Create the basic HTML structure with Tailwind CSS and include a simple header with "PropertyLearn" logo and basic navigation (Home, Courses, Login).

---

## 🎯 **PROMPT 2: Simplified Homepage**

Build a clean, focused homepage for PropertyLearn MVP with:

**Header/Navigation (Keep Simple):**
- Logo: "PropertyLearn" with simple book icon
- Navigation links: Home, Courses
- Right side: Login button (ghost style), Sign Up button (primary)
- Mobile hamburger menu
- Clean white background, no sticky behavior needed

**Hero Section (Simplified):**
- Large heading: "Learn Property Investment"
- Subheading: "Quick, practical courses for busy investors"
- Single CTA button: "Start Learning" (primary button)
- Background: Simple gradient from primary to accent
- No complex graphics needed

**Course Grid Section:**
- Title: "Available Courses"
- Simple 3-column grid (1 on mobile, 2 on tablet, 3 on desktop)
- Show exactly 3 courses (keep it simple for MVP)

**Remove:** Stats section, complex hero content, testimonials, footer content, feature lists.

Keep the design clean and minimal - focus on getting users to courses quickly.

---

## 🎯 **PROMPT 3: Simple Course Cards**

Create basic course cards for the MVP with minimal but essential information:

**Course Card Design (Simplified):**
- Course thumbnail image (16:9 aspect ratio)
- Course title (1-2 lines max)
- Course description (2-3 lines max)
- Duration display (clock icon + "30 minutes")
- Lesson count (book icon + "5 lessons")
- Single CTA button: "Start Course"
- Simple hover effect (shadow increase)

**Exactly 3 Courses to Display:**
1. **Property Investment Basics**
   - Description: "Learn the fundamentals of property investment in 30 minutes."  
   - Duration: 30 minutes, 5 lessons
   - Thumbnail: Use Unsplash property image
   
2. **Buy-to-Let Essentials**
   - Description: "Everything you need to know about buy-to-let property."
   - Duration: 35 minutes, 6 lessons
   - Thumbnail: Use Unsplash rental property image
   
3. **Market Research**
   - Description: "How to research property markets effectively."
   - Duration: 25 minutes, 4 lessons
   - Thumbnail: Use Unsplash analytics/research image

**Remove:** Difficulty badges, progress bars, complex metadata, instructor info, ratings.

Grid layout: 1 column mobile, 2 columns tablet, 3 columns desktop.

---

## 🎯 **PROMPT 4: Course Detail Page (Simplified)**

Create a clean course detail page (/courses/[id]) with only essential information:

**Course Header (Keep Simple):**
- Course title (large heading)
- Course description (1-2 paragraphs)
- Basic metadata: Duration + lesson count only
- Course thumbnail image
- Large "Start Course" button
- No instructor info, no ratings, no complex features

**Course Lessons List:**
- Simple "Course Lessons" heading
- List of lessons showing:
  - Lesson number (1, 2, 3, etc.)
  - Lesson title
  - Lesson duration
  - Simple play icon
- Click takes you to lesson player
- No completion checkmarks, no preview badges, no locks

**Sample Lesson Structure for Course 1:**
1. Introduction to Property Investment (6 min)
2. Types of Property Investment (7 min)  
3. Financing Your First Property (8 min)
4. Location Analysis (5 min)
5. Making Your First Investment (4 min)

**Remove:** Learning objectives, requirements, instructor section, reviews, complex curriculum, progress indicators.

Keep it clean and focused - get users watching lessons quickly.

---

## 🎯 **PROMPT 5: Simple Lesson Player**

Build a basic lesson player page (/lessons/[id]) focused on core functionality:

**Video Player Area:**
- Simple video player container (16:9 aspect ratio)
- Mock video player with:
  - Large play button in center
  - Basic progress bar at bottom
  - Simple time display (current/total)
- Dark background for video area
- No complex controls, no fullscreen, no advanced features

**Lesson Information (Below Video):**
- Lesson title
- Simple progress display: "Progress: 45%"
- "Mark as Complete" button (always enabled for MVP)
- Completion checkmark if completed

**Simple Navigation:**
- "Previous Lesson" and "Next Lesson" buttons
- "Back to Course" button
- No complex course progress indicators

**Remove:** Resources sidebar, notes section, advanced video controls, downloadable materials, complex progress tracking.

**Mock Video Behavior:**
- Clicking play button changes to pause
- Progress bar shows static progress (simulate with animation)
- Completion updates when "Mark as Complete" is clicked

Keep it functional but simple - focus on core learning experience.

---

## 🎯 **PROMPT 6: Basic Authentication Pages**

Create simple, clean authentication pages:

**Sign Up Page (/register):**
- Centered form on clean background
- Simple form fields:
  - First Name
  - Last Name  
  - Email Address
  - Password
- "Create Account" button
- "Already have an account? Sign In" link
- No social proof, no feature callouts, no complex validation

**Sign In Page (/login):**
- Similar clean layout
- Email and Password fields only
- "Sign In" button
- "Don't have an account? Sign Up" link
- "Forgot Password?" link (can be dummy link for MVP)

**Form Behavior (Keep Simple):**
- Basic form validation (required fields)
- Success message on submit: "Welcome! Redirecting..."
- Simple loading state on buttons
- Mock authentication (always successful for MVP demo)

**Remove:** Experience level selectors, social login, complex validation, benefits callouts, social proof.

Both pages should work on mobile and desktop with clean, minimal design.

---

## 🎯 **PROMPT 7: Mobile Responsiveness & Final Polish**

Ensure the entire MVP platform works perfectly on mobile:

**Mobile Navigation:**
- Hamburger menu for mobile
- Simple slide-out menu with Home, Courses, Login links
- No bottom tabs needed for MVP

**Mobile Course Cards:**
- Single column on mobile
- Cards stack vertically
- Touch-friendly buttons
- Proper spacing

**Mobile Lesson Player:**
- Full-width video on mobile
- Stacked layout for lesson info
- Large, touch-friendly buttons

**Mobile Forms:**
- Full-width inputs
- Large buttons
- Proper keyboard types

**Final Polish:**
- Hover effects on desktop
- Basic loading states
- Simple transitions (fade in/out)
- Consistent spacing throughout
- Clean typography hierarchy

**Performance:**
- Optimize images
- Clean, minimal code
- Fast loading times

**Test Sizes:** 375px (mobile), 768px (tablet), 1024px+ (desktop)

**Remove:** Complex animations, advanced interactions, analytics, tracking.

---

## 🎯 **FINAL MVP CHECKLIST**

Your simplified PropertyLearn MVP should include ONLY:

### ✅ **Included Pages:**
- **Homepage** - Hero + 3 course cards
- **Course Detail** - Course info + lesson list (3 courses)
- **Lesson Player** - Video player + basic progress (15 total lessons)
- **Login Page** - Simple email/password form
- **Register Page** - Basic signup form

### ❌ **NOT Included (For Later):**
- User dashboard/profile
- Progress analytics
- Achievement system
- Certificates
- Advanced video features
- User settings
- Search functionality
- Course ratings/reviews
- Instructor profiles
- Complex progress tracking

### 🎯 **MVP User Flow:**
1. User visits homepage
2. Clicks on a course
3. Views course lessons
4. Clicks on a lesson
5. Watches lesson and marks complete
6. Can register/login (basic forms)

### 📱 **Technical Requirements:**
- Fully responsive (mobile-first)
- Clean, professional design
- Fast loading
- Works without backend (static demo)
- Ready for 24-hour deployment

This MVP focuses on **core learning functionality** - users can browse courses, watch lessons, and track basic progress. Perfect for rapid deployment and user validation! 🚀