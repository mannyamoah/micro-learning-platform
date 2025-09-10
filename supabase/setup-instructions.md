# Supabase Database Setup Instructions

This guide will help you set up the complete database schema for your micro-learning platform.

## 📋 Prerequisites

1. **Supabase Account**: Create account at [supabase.com](https://supabase.com)
2. **New Project**: Create a new Supabase project
3. **Project Credentials**: Note down your project URL and API keys

## 🚀 Quick Setup (Recommended)

### Step 1: Get Your Credentials
From your Supabase dashboard:
```
Project URL: https://your-project-id.supabase.co
Anon Key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Service Role Key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Step 2: Update Environment Variables
Copy `.env.local.example` to `.env.local` and add your credentials:
```bash
cp .env.local.example .env.local
```

Edit `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
```

### Step 3: Run Database Migrations
Execute each migration file in order using the Supabase SQL Editor:

#### 1. Create Users Table
```sql
-- Copy and paste content from: supabase/migrations/001_create_users_table.sql
```

#### 2. Create Courses Table  
```sql
-- Copy and paste content from: supabase/migrations/002_create_courses_table.sql
```

#### 3. Create Lessons Table
```sql
-- Copy and paste content from: supabase/migrations/003_create_lessons_table.sql
```

#### 4. Create User Progress Table
```sql
-- Copy and paste content from: supabase/migrations/004_create_user_progress_table.sql
```

#### 5. Create Achievements Table
```sql
-- Copy and paste content from: supabase/migrations/005_create_achievements_table.sql
```

#### 6. Create Storage Buckets
```sql
-- Copy and paste content from: supabase/migrations/006_create_storage_buckets.sql
```

### Step 4: Seed Sample Data (Optional)
For development and testing:

#### Sample Achievements
```sql
-- Copy and paste content from: supabase/seed/001_sample_achievements.sql
```

#### Sample Courses and Lessons
```sql
-- Copy and paste content from: supabase/seed/002_sample_courses_and_lessons.sql
```

## 🔧 Manual Setup (Alternative)

If you prefer step-by-step manual setup:

### 1. Authentication Configuration
In Supabase Dashboard → Authentication → Settings:
- Enable email confirmations (optional for development)
- Configure redirect URLs for your app
- Set up social providers if needed

### 2. Database Tables
Navigate to Database → SQL Editor and create tables individually.

### 3. Row Level Security
All tables have RLS enabled with appropriate policies:
- **Users**: Can view/edit own profile
- **Courses**: Public read for published courses
- **Lessons**: Access for enrolled users only
- **Progress**: Private to each user
- **Achievements**: Public read, system write

### 4. Storage Buckets
Navigate to Storage and verify these buckets were created:
- `course-videos` (private, 500MB limit)
- `course-thumbnails` (public, 5MB limit) 
- `course-resources` (private, 50MB limit)
- `user-avatars` (public, 2MB limit)

## 📊 Database Schema Overview

```
Users
├── Authentication (handled by Supabase Auth)
├── Profile information (first_name, last_name, experience_level)
└── Preferences (JSON object for customization)

Courses
├── Basic information (title, description, thumbnail)
├── Metadata (difficulty, duration, lesson_count)
├── Publishing status (is_published)
└── Instructor relationship

Lessons  
├── Course relationship (course_id)
├── Content (title, description, video_url)
├── Structure (order_index, duration)
├── Resources (JSON array of files/links)
└── Quiz questions (JSON array)

User Progress
├── User-lesson tracking (unique constraint)
├── Completion status and timestamps
├── Watch time tracking
├── Quiz scores and attempts
└── Personal notes and bookmarks

Achievements & Streaks
├── Achievement definitions with criteria
├── User achievement tracking
├── Learning streak calculation
└── Automatic progress updates via triggers
```

## 🔒 Security Features

- **Row Level Security (RLS)** enabled on all tables
- **Storage policies** for secure file access
- **Automatic triggers** for data consistency
- **User isolation** - users can only access their own data
- **Instructor permissions** - course creators can manage their content

## 🧪 Testing Your Setup

### 1. Test Authentication
```javascript
// Test user registration
const { data, error } = await supabase.auth.signUp({
  email: 'test@example.com',
  password: 'password123'
})
```

### 2. Test Course Access
```javascript
// Test course listing
const { data: courses } = await supabase
  .from('courses')
  .select('*')
  .eq('is_published', true)
```

### 3. Test API Endpoints
With your development server running:
```bash
curl http://localhost:3000/api/health
curl http://localhost:3000/api/v1/courses
```

## 📱 Mobile Integration Notes

The database is optimized for mobile apps:
- **Offline sync** support with timestamps
- **Efficient indexes** for fast queries
- **Minimal data transfer** with selective fields
- **Progressive loading** with pagination

## 🎨 Lovable Integration Notes

Perfect for Lovable frontend:
- **REST API** endpoints ready
- **Real-time subscriptions** via Supabase
- **Authentication** works across platforms
- **File uploads** handled by storage policies

## 🚨 Troubleshooting

### Common Issues:
1. **RLS Policies**: Make sure user is authenticated for protected operations
2. **Storage Access**: Check bucket policies if file uploads fail
3. **Triggers**: Verify functions exist before creating triggers
4. **Foreign Keys**: Ensure referenced tables exist before creating relationships

### Debug Queries:
```sql
-- Check if user profile was created automatically
SELECT * FROM public.users WHERE email = 'your-email@example.com';

-- Verify course lesson counts are updating
SELECT id, title, lesson_count, duration FROM public.courses;

-- Check storage bucket configuration
SELECT * FROM storage.buckets;
```

## ✅ Verification Checklist

- [ ] Environment variables configured
- [ ] All 6 migration files executed successfully
- [ ] Sample data loaded (optional)
- [ ] Storage buckets created with proper policies
- [ ] Authentication working (sign up/login)
- [ ] API endpoints responding
- [ ] RLS policies protecting data appropriately

Your database is now ready for both mobile app and Lovable frontend integration! 🎉