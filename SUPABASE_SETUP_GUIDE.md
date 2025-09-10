# Supabase Setup Guide for MVP

## 🚀 Quick Setup (5 minutes)

### 1. Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Sign up/Login and click "New Project"
3. Choose organization and enter:
   - **Name**: `property-learning-mvp`
   - **Database Password**: Choose a strong password
   - **Region**: Choose closest to your users
4. Click "Create new project" (takes ~2 minutes)

### 2. Get Your Keys
1. In your Supabase dashboard, go to **Settings > API**
2. Copy these values:
   - **URL**: `https://your-project.supabase.co`
   - **anon public key**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

### 3. Set Environment Variables
1. Create `.env.local` file in your project root:
```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 4. Run Database Migrations
1. In Supabase dashboard, go to **SQL Editor**
2. Click "New Query"
3. Copy and paste contents of `supabase/migrations/001_simple_mvp_schema.sql`
4. Click "Run" to create tables and sample data
5. Repeat for `supabase/migrations/002_lessons_table.sql`

### 5. Enable Authentication
1. Go to **Authentication > Settings**
2. Ensure "Enable email confirmations" is **OFF** for MVP (enables instant signup)
3. Under "Auth Providers", ensure "Email" is enabled

## ✅ Test Your Setup

### Test Database Connection
```bash
# In your terminal
npm run dev
# Visit http://localhost:3000
# You should see 3 courses loaded from Supabase
```

### Test Authentication
1. Visit http://localhost:3000/register
2. Create a test account
3. You should be redirected and logged in

### Test API Endpoints
```bash
# Test courses API
curl http://localhost:3000/api/courses

# Test single course
curl http://localhost:3000/api/courses/11111111-1111-1111-1111-111111111111

# Test lessons
curl http://localhost:3000/api/lessons/lesson-1-1
```

## 🔧 Troubleshooting

### Common Issues:

**1. "Invalid API key" error**
- Double-check your environment variables
- Restart your dev server after adding .env.local
- Ensure no extra spaces in the keys

**2. "relation does not exist" error**
- Make sure you ran both migration files in SQL Editor
- Check **Database > Tables** to see if tables were created

**3. Authentication not working**
- Verify email confirmations are disabled
- Check Network tab in browser for API errors
- Ensure Supabase URL doesn't end with trailing slash

**4. CORS errors**
- Supabase automatically handles CORS for your domain
- Make sure you're using the correct project URL

### Verify Tables Were Created
In Supabase dashboard, go to **Database > Tables**. You should see:
- ✅ `courses` (3 sample courses)
- ✅ `lessons` (15 sample lessons)  
- ✅ `user_progress` (empty initially)
- ✅ `lesson_progress` (empty initially)

## 🎯 MVP Data Structure

### Sample Courses Created:
1. **Property Investment Basics** (5 lessons, 30 min)
2. **Buy-to-Let Essentials** (6 lessons, 35 min)
3. **Market Research** (4 lessons, 25 min)

### Authentication Flow:
- Users sign up with email/password
- No email confirmation required (MVP setting)
- JWT tokens handled automatically by Supabase
- User sessions persist across browser refreshes

### Progress Tracking:
- Lesson progress stored per user/lesson
- Course progress calculated from lesson completions
- Real-time updates when lessons are completed

## 🚀 Production Considerations

For production deployment, you'll want to:

1. **Enable Email Confirmations**:
   - Go to Auth > Settings
   - Enable "Enable email confirmations"
   - Set up email templates

2. **Configure Custom Domain**:
   - Set up custom domain in Supabase settings
   - Update CORS and redirect URLs

3. **Add Row Level Security**:
   - Already included in migrations
   - Users can only see their own progress
   - All users can read published courses

4. **Set up Backups**:
   - Supabase handles automated backups
   - Consider point-in-time recovery for production

Your Supabase backend is now ready for your 24-hour MVP deployment! 🎉

## 📊 Database Schema Summary

```sql
-- Core Tables:
courses (id, title, description, duration, lesson_count, thumbnail, difficulty)
lessons (id, course_id, title, duration, video_url, order_number)
user_progress (user_id, course_id, progress_percent, completed_at)
lesson_progress (user_id, lesson_id, progress_percent, completed)

-- Authentication:
auth.users (managed by Supabase Auth)

-- Relationships:
courses -> lessons (one-to-many)
users -> user_progress (one-to-many)
users -> lesson_progress (one-to-many)
```

Perfect for MVP with room to scale! 🚀