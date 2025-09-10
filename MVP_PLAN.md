# 24-Hour MVP Plan - Simple Micro-Learning Platform

## 🎯 Core MVP Features ONLY

### What to KEEP:
1. **Course List** - Simple grid of available courses
2. **Lesson Player** - Basic video player with progress
3. **Simple Progress** - Just % completion per course
4. **Basic Auth** - Email/password login only

### What to REMOVE:
- ❌ User dashboard with complex analytics
- ❌ Achievement/gamification system
- ❌ Certificates and badges
- ❌ Progress analytics and charts
- ❌ User profiles with avatars
- ❌ Learning streaks and goals
- ❌ Advanced statistics

## 📱 Simplified Pages:
1. **Homepage** - Hero + course grid
2. **Course Detail** - Course info + lessons list
3. **Lesson Player** - Video + basic progress
4. **Login/Register** - Simple forms

## 🗄️ Minimal Database:
```sql
-- Users (just basics)
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  name TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Courses (simplified)
CREATE TABLE courses (
  id UUID PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  video_url TEXT,
  duration INTEGER, -- seconds
  created_at TIMESTAMP DEFAULT NOW()
);

-- Simple Progress (just completion %)
CREATE TABLE user_progress (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  course_id UUID REFERENCES courses(id),
  progress_percent INTEGER DEFAULT 0,
  completed_at TIMESTAMP,
  updated_at TIMESTAMP DEFAULT NOW()
);
```

## 🚀 24-Hour Deployment Plan:

### Hours 1-4: Simplify Frontend
- Remove complex pages (dashboard, profile, progress analytics)
- Keep only: home, courses, lesson player, auth
- Strip out achievements, certificates, complex UI

### Hours 5-8: Minimal Backend
- Simple Supabase setup with 3 tables
- Basic auth (email/password only)
- Simple API for courses and progress

### Hours 9-12: Core Functionality
- Video player with basic progress tracking
- Course enrollment (just a database record)
- Simple progress saving (% complete)

### Hours 13-16: Polish & Test
- Mobile responsive
- Basic error handling
- Test core user flow

### Hours 17-24: Deploy
- Deploy to Vercel/Netlify
- Configure Supabase production
- Final testing

## 🎯 Success Metrics:
- User can register/login
- User can browse courses
- User can watch lessons
- User can see their progress %
- Works on mobile

This is deployable in 24 hours with core learning functionality!