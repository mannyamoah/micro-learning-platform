# Lovable UI/UX Design Prompts Sequence
## Property Investment Micro-Learning Platform

> **Instructions**: Use these prompts sequentially in Lovable. Each prompt builds on the previous ones to create a complete, professional micro-learning platform.

---

## 🎯 **PROMPT 1: Project Setup & Design System**

Create a modern property investment learning platform called "PropertyLearn". Use a professional design system with these specifications:

**Design System:**
- **Primary Color**: Deep blue (#1e40af) - represents trust and professionalism
- **Secondary Color**: Slate gray (#64748b) - for text and subtle elements  
- **Accent Color**: Emerald green (#10b981) - for success states and progress
- **Background**: Clean white (#ffffff) with subtle gray sections (#f1f5f9)
- **Typography**: Inter font family, modern and readable
- **Component Style**: Clean, modern cards with subtle shadows
- **Border Radius**: 8px for cards, 6px for buttons
- **Spacing**: 8px grid system (8px, 16px, 24px, 32px, 48px, 64px)

**Key UI Elements:**
- Modern gradient hero sections
- Card-based layouts for courses
- Progress bars and indicators
- Achievement badges and icons
- Clean navigation with sticky header
- Mobile-first responsive design

Create the basic HTML structure with Tailwind CSS classes and include a header with logo "PropertyLearn" and navigation menu.

---

## 🎯 **PROMPT 2: Homepage Hero & Navigation**

Build a compelling homepage for PropertyLearn with:

**Header/Navigation:**
- Logo: "PropertyLearn" with a book/house icon
- Navigation links: Home, Courses, My Learning, Progress
- Right side: Sign In button (ghost style), Get Started button (primary)
- Mobile hamburger menu
- Sticky header with shadow on scroll

**Hero Section:**
- Large heading: "Master Property Investment One Lesson at a Time"
- Subheading: "Learn property investment through bite-sized courses designed for busy professionals. Get expert insights, track your progress, and build wealth through real estate."
- Two CTA buttons: "Start Learning Free" (primary), "Browse Courses" (outline)
- Background: Subtle gradient from primary/10 to accent/10
- Hero image or icon representing property/learning

**Stats Section (below hero):**
Four stat cards in a grid showing:
- 50+ Expert Lessons (book icon)
- 1,200+ Active Learners (users icon) 
- 95% Completion Rate (trending up icon)
- 500+ Certificates Earned (award icon)

Make it fully responsive and visually appealing.

---

## 🎯 **PROMPT 3: Course Cards & Featured Courses**

Create a "Featured Courses" section with course cards displaying:

**Course Card Design:**
- Course thumbnail image (aspect ratio 16:9)
- Difficulty badge (Beginner: green, Intermediate: yellow, Advanced: red)
- Course title (max 2 lines, truncated)
- Course description (max 3 lines, truncated)
- Duration display (clock icon + time like "45 minutes")
- Lesson count (book icon + "12 lessons")
- Progress bar (only for enrolled courses)
- CTA button: "Start Course" or "Continue Learning"
- Hover effects with subtle shadow increase

**Sample Courses to Display:**
1. **Property Investment Fundamentals** (Beginner)
   - Description: "Learn the basics of property investment, including market analysis, financing options, and risk assessment strategies."
   - Duration: 30 minutes, 8 lessons
   
2. **Buy-to-Let Strategies** (Intermediate)
   - Description: "Master the art of buy-to-let investments. Understand rental yields, tenant management, and portfolio growth."
   - Duration: 45 minutes, 12 lessons
   
3. **Commercial Property Investment** (Advanced)
   - Description: "Explore commercial real estate opportunities, valuation methods, and advanced investment strategies."
   - Duration: 60 minutes, 15 lessons

Use placeholder images from Unsplash (real estate/property themed).
Grid layout: 1 column mobile, 2 columns tablet, 3 columns desktop.

---

## 🎯 **PROMPT 4: User Dashboard & Progress Tracking**

Design a user dashboard page (/dashboard) with:

**Dashboard Stats (top section):**
4 stat cards showing:
- **Courses Progress**: "3/5 courses completed" with progress bar showing 60%
- **Learning Time**: "12h 30m total" with "5 active days this week" 
- **Learning Streak**: "7 🔥" with "days in a row"
- **Total Points**: "1,250" with "Level 2" badge

**Current Courses Section:**
- Title: "Continue Learning"
- Course cards showing enrolled courses with:
  - Course title and thumbnail
  - Progress percentage and progress bar
  - "Continue" button
  - Time remaining estimate
  - Last lesson watched

**Recommended Courses Section:**
- Title: "Recommended for You"
- Based on user's experience level
- Course cards similar to homepage but with "Recommended" badge
- "View All Courses" button

**Recent Achievements:**
- Small cards showing recently earned badges
- Achievement icons with names like "First Course Complete", "7-Day Streak"

Make the layout clean and organized with proper spacing.

---

## 🎯 **PROMPT 5: Course Detail Page**

Create a detailed course view page (/courses/[id]) with:

**Course Header:**
- Course title (large heading)
- Course description (2-3 paragraphs)
- Course metadata: Difficulty badge, duration, lesson count, instructor name
- Course thumbnail/preview video
- Enroll button or Continue button (if already enrolled)
- Progress indicator (if enrolled)

**Course Curriculum Section:**
- "Course Contents" heading
- Expandable lesson list showing:
  - Lesson number and title
  - Lesson duration
  - Completion checkmark (if completed)
  - Preview badge (for free preview lessons)
  - Lock icon (for premium lessons if not enrolled)
- Total course duration at bottom

**What You'll Learn Section:**
- Bullet points of learning objectives
- Skills and knowledge gained
- Icons for each objective

**Course Requirements:**
- Prerequisites (if any)
- Required experience level
- Equipment/software needed

**Instructor Section:**
- Instructor photo and bio
- Credentials and experience
- Other courses by instructor

**Student Reviews (optional):**
- Star ratings
- Review text
- Student names and completion status

Responsive design with proper information hierarchy.

---

## 🎯 **PROMPT 6: Video Lesson Player**

Build a lesson player page (/lessons/[id]) with:

**Video Player Area:**
- Full-width video player (16:9 aspect ratio)
- Custom video controls overlay:
  - Play/pause button (center and bottom left)
  - Progress scrubber bar
  - Time display (current/total)
  - Volume control
  - Fullscreen button
  - Skip buttons (±10 seconds)
- Dark overlay for controls that auto-hides

**Lesson Information (below video):**
- Lesson title and description
- Progress indicator showing completion percentage
- "Mark as Complete" button (disabled until 90% watched)
- Completion checkmark if already completed

**Lesson Navigation:**
- Previous/Next lesson buttons
- Course overview link
- Progress through course indicator

**Resources Sidebar (desktop) or Section (mobile):**
- Downloadable resources list:
  - PDF guides
  - Templates
  - Checklists
  - External links
- Download icons and file type indicators

**Notes Section (optional):**
- Personal notes text area
- Timestamps for notes
- Save notes functionality

Ensure video is responsive and controls are touch-friendly on mobile.

---

## 🎯 **PROMPT 7: Authentication Pages**

Create beautiful sign-in and sign-up pages:

**Sign Up Page (/register):**
- Centered form with company branding
- Gradient background (subtle)
- Form fields:
  - First name, Last name
  - Email address (with email icon)
  - Password (with show/hide toggle)
  - Experience level selector (Beginner/Intermediate/Advanced badges)
- Benefits callout box showing:
  - "Expert-designed property courses" (checkmark icon)
  - "Track your learning progress" (chart icon)  
  - "Earn achievements and certificates" (trophy icon)
- "Create Account" button
- "Already have an account? Sign In" link
- Social proof: "Join 1,200+ property investors already learning"

**Sign In Page (/login):**
- Similar layout but simpler
- Email and password fields only
- "Sign In" button
- "Don't have an account? Sign Up" link
- "Forgot password?" link

**Form Validation:**
- Real-time validation with error messages
- Success states with green indicators
- Loading states on buttons
- Proper accessibility labels

Both pages should be mobile-responsive and visually consistent.

---

## 🎯 **PROMPT 8: User Profile & Settings**

Design a user profile page (/profile) with:

**Profile Header:**
- User avatar (circular)
- Name and experience level badge
- "Member since" date
- Edit profile button

**Learning Statistics:**
- Total courses completed
- Total learning time
- Current learning streak
- Achievement count
- Progress charts/graphs

**Profile Settings Tab:**
- Personal information form (name, email, experience level)
- Avatar upload area
- Learning preferences:
  - Email notifications toggle
  - Course difficulty preferences
  - Learning reminders
- Password change section

**Achievement Gallery:**
- Grid of earned achievements with:
  - Achievement icon/badge
  - Achievement name
  - Date earned
  - Progress towards next achievements

**Learning History:**
- List of completed courses
- Completion dates and scores
- Certificates earned (download links)

**Account Settings:**
- Privacy settings
- Delete account option
- Export data option

Use tabs or sections to organize content clearly.

---

## 🎯 **PROMPT 9: Course Catalog & Search**

Create a comprehensive courses page (/courses) with:

**Page Header:**
- "All Courses" title
- Search bar with placeholder "Search courses..."
- Filter dropdown for difficulty level
- Sort dropdown (Newest, Popular, Duration)
- Results count display

**Filter Sidebar (desktop) / Collapsible Section (mobile):**
- Difficulty levels (checkboxes)
- Duration ranges (Under 30min, 30-60min, 60+ min)
- Categories (if multiple)
- Rating filter (4+ stars, etc.)
- Clear all filters button

**Course Grid:**
- Responsive grid (1/2/3 columns)
- Course cards with all details from earlier prompts
- Loading skeleton states
- "Load More" button or pagination

**Search Results:**
- Highlight search terms in results
- "No results found" state with suggestions
- Search suggestions/autocomplete

**Popular/Featured Section:**
- "Popular This Week" courses
- "New Courses" section
- Instructor spotlights

**Empty States:**
- No results found illustration
- No courses in filter illustration
- Loading states with skeletons

Ensure smooth filtering and search experience.

---

## 🎯 **PROMPT 10: Progress & Analytics Dashboard**

Build a comprehensive progress page (/progress) with:

**Progress Overview:**
- Overall completion percentage (large circular progress)
- Current learning streak with flame icons
- Weekly learning goals progress
- Time spent learning this month

**Learning Analytics:**
- Interactive charts showing:
  - Daily learning time (bar chart)
  - Course completion over time (line chart)
  - Performance by difficulty level (pie chart)
- Time period selector (7 days, 30 days, 6 months)

**Achievement Progress:**
- Grid of achievements (earned and unearned)
- Progress bars for achievements in progress
- "Close to earning" section highlighting achievements near completion

**Course Performance:**
- Table of completed courses with:
  - Course name
  - Completion date
  - Quiz scores
  - Time spent
  - Certificate status
- Export/download options

**Learning Streaks:**
- Calendar view showing learning activity
- Current streak details
- Streak history and personal bests

**Goals & Targets:**
- Set learning goals (courses per month, time per week)
- Progress towards current goals
- Goal achievement history

Use charts from Recharts library for data visualization.
Make it inspiring and motivational with positive language.

---

## 🎯 **PROMPT 11: Mobile Optimization & Responsive Design**

Optimize the entire platform for mobile devices:

**Mobile Navigation:**
- Collapsible hamburger menu
- Bottom tab navigation for main sections (Home, Courses, Progress, Profile)
- Swipe gestures for course navigation
- Pull-to-refresh on course listings

**Mobile Course Cards:**
- Stack layout instead of grid on small screens
- Larger touch targets for buttons
- Simplified information hierarchy
- Swipeable course carousels

**Mobile Video Player:**
- Full-screen video option
- Touch controls optimized for mobile
- Landscape mode support
- Picture-in-picture mode

**Mobile Forms:**
- Large input fields
- Proper keyboard types (email, password)
- Touch-friendly buttons
- Scroll-to-error functionality

**Performance Optimization:**
- Lazy loading for images
- Skeleton loading states
- Progressive image loading
- Optimized font loading

**Touch Interactions:**
- Swipe gestures where appropriate
- Touch feedback animations
- Proper touch target sizes (44px minimum)
- Haptic feedback hints

Test on various screen sizes: 375px (mobile), 768px (tablet), 1024px+ (desktop).

---

## 🎯 **PROMPT 12: Final Polish & Animations**

Add final polish with micro-interactions and animations:

**Page Transitions:**
- Smooth fade-in animations for page loads
- Staggered animations for lists and grids
- Loading state animations

**Interactive Elements:**
- Hover effects on buttons and cards
- Click animations with scale effects
- Progress bar animations
- Achievement unlock animations

**Form Interactions:**
- Input focus states with subtle glows
- Validation animations (shake for errors, checkmark for success)
- Button loading states with spinners

**Course Progress:**
- Animated progress bars
- Confetti effect for course completion
- Achievement badge pop-in animations

**Navigation:**
- Smooth mobile menu slide animations
- Active state indicators
- Breadcrumb animations

**Performance Considerations:**
- Use CSS transforms for animations (GPU acceleration)
- Respect reduced motion preferences
- Keep animations under 300ms for responsiveness
- Use proper easing curves (ease-out for entrances, ease-in for exits)

**Accessibility:**
- Proper ARIA labels
- Keyboard navigation support
- Screen reader friendly
- High contrast color options
- Focus indicators
- Skip links for main content

**Final QA Checklist:**
- ✅ All pages are responsive (mobile, tablet, desktop)
- ✅ Forms work with proper validation
- ✅ Navigation is intuitive and consistent
- ✅ Loading states are implemented
- ✅ Error states are handled gracefully
- ✅ Accessibility standards are met
- ✅ Performance is optimized
- ✅ Brand consistency across all pages

Your PropertyLearn platform is now complete with a professional, modern UI that works beautifully across all devices! 🎉