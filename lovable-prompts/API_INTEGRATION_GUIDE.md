# API Integration Guide for MVP
## Connecting Lovable Frontend to Your Backend

Once you have the Lovable frontend built using the simplified prompts, use this guide to connect it to your Next.js API backend.

---

## 🔗 **API Endpoints to Connect**

### Course Endpoints
```javascript
// Get all courses
GET /api/courses
// Response: Array of course objects

// Get single course with lessons
GET /api/courses/[id]
// Response: Course object with lessons array

// Get single lesson
GET /api/lessons/[id]  
// Response: Lesson object with content
```

### User Progress Endpoints
```javascript
// Get user progress for a course
GET /api/progress/[courseId]
// Response: Progress object with completion percentage

// Update lesson progress
POST /api/progress/[lessonId]
// Body: { progressPercent: number, completed: boolean }

// Mark lesson as complete
POST /api/progress/[lessonId]/complete
// Response: Updated progress
```

### Authentication Endpoints
```javascript
// User registration
POST /api/auth/register
// Body: { firstName, lastName, email, password }

// User login
POST /api/auth/login
// Body: { email, password }

// Get current user
GET /api/auth/user
// Response: User object
```

---

## 🛠 **Frontend Code Updates**

### 1. Replace Mock Data with API Calls

**In your Lovable course components, replace static data with:**

```javascript
// courses/page.tsx
useEffect(() => {
  fetch('/api/courses')
    .then(res => res.json())
    .then(setCourses)
}, [])

// courses/[id]/page.tsx  
useEffect(() => {
  fetch(`/api/courses/${params.id}`)
    .then(res => res.json())
    .then(setCourse)
}, [params.id])

// lessons/[id]/page.tsx
useEffect(() => {
  fetch(`/api/lessons/${params.id}`)
    .then(res => res.json())
    .then(setLesson)
}, [params.id])
```

### 2. Update Progress Tracking

**In lesson player component:**

```javascript
const updateProgress = async (progressPercent) => {
  await fetch(`/api/progress/${lessonId}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ progressPercent })
  })
}

const markComplete = async () => {
  await fetch(`/api/progress/${lessonId}/complete`, {
    method: 'POST'
  })
  // Update UI to show completion
}
```

### 3. Connect Authentication

**In login/register forms:**

```javascript
const handleLogin = async (formData) => {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
  })
  
  if (response.ok) {
    // Redirect to courses or dashboard
    window.location.href = '/'
  } else {
    // Show error message
    setError('Invalid credentials')
  }
}

const handleRegister = async (formData) => {
  const response = await fetch('/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
  })
  
  if (response.ok) {
    // Redirect to courses
    window.location.href = '/'
  } else {
    // Show error message
    setError('Registration failed')
  }
}
```

---

## 🔐 **Authentication State Management**

### Simple Auth Context (for Lovable)

```javascript
// contexts/AuthContext.js
import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user is logged in
    fetch('/api/auth/user')
      .then(res => res.ok ? res.json() : null)
      .then(setUser)
      .finally(() => setLoading(false))
  }, [])

  const login = async (credentials) => {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    })
    
    if (response.ok) {
      const userData = await response.json()
      setUser(userData)
      return true
    }
    return false
  }

  const logout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
```

---

## 📊 **Data Shape Reference**

### Course Object
```javascript
{
  id: "uuid",
  title: "Property Investment Basics",
  description: "Learn the fundamentals...",
  duration: 1800, // seconds
  lessonCount: 5,
  thumbnail: "https://...",
  difficulty: "beginner",
  isPublished: true,
  lessons: [
    {
      id: "uuid",
      title: "Introduction to Property Investment", 
      duration: 360,
      videoUrl: "https://...",
      order: 1
    }
  ]
}
```

### Progress Object
```javascript
{
  id: "uuid",
  userId: "uuid",
  courseId: "uuid", 
  progressPercent: 75, // 0-100
  completedAt: "2024-01-01T10:00:00Z", // if 100%
  updatedAt: "2024-01-01T10:00:00Z"
}
```

### User Object
```javascript
{
  id: "uuid",
  email: "user@example.com",
  name: "John Doe",
  createdAt: "2024-01-01T10:00:00Z"
}
```

---

## 🚀 **Deployment Steps**

### 1. Deploy Backend (Next.js API)
```bash
# Deploy to Vercel
npm install -g vercel
vercel --prod

# Set environment variables:
# - DATABASE_URL (Supabase connection)
# - NEXTAUTH_SECRET (for auth)
# - NEXTAUTH_URL (your domain)
```

### 2. Deploy Frontend (Lovable)
```bash
# In Lovable, set API base URL to your backend:
const API_BASE_URL = 'https://your-api-domain.vercel.app'

# Update all fetch calls to use full URLs:
fetch(`${API_BASE_URL}/api/courses`)
```

### 3. Configure CORS
```javascript
// In your Next.js API routes
export default async function handler(req, res) {
  // Add CORS headers
  res.setHeader('Access-Control-Allow-Origin', 'https://your-lovable-domain.com')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  
  // Your API logic here...
}
```

---

## 🧪 **Testing the Integration**

### 1. Test API Endpoints
```bash
curl https://your-api-domain.vercel.app/api/courses
curl https://your-api-domain.vercel.app/api/courses/course-id
```

### 2. Test Frontend Integration
- Visit Lovable app
- Check browser Network tab for API calls
- Verify data loads correctly
- Test login/register flows
- Test lesson progress updates

### 3. Error Handling
```javascript
// Add error handling to all API calls
const fetchWithErrorHandling = async (url, options = {}) => {
  try {
    const response = await fetch(url, options)
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    return await response.json()
  } catch (error) {
    console.error('API Error:', error)
    // Show user-friendly error message
    throw error
  }
}
```

---

## ✅ **Final Integration Checklist**

- [ ] All course data loads from API
- [ ] Lessons play and track progress
- [ ] User can register and login
- [ ] Progress persists between sessions
- [ ] Mobile responsive design maintained
- [ ] Error states handled gracefully
- [ ] Loading states implemented
- [ ] CORS configured correctly
- [ ] Environment variables set
- [ ] Both frontend and backend deployed

Your MVP is now fully integrated and ready for users! 🎉