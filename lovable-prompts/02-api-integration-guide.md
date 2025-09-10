# Lovable API Integration Guide
## Connecting to Your Micro-Learning Platform API

> **Use this guide to integrate your Lovable frontend with the API backend you've already built.**

---

## 🔧 **API Configuration Setup**

Add this configuration to your Lovable project:

```javascript
// lib/api-config.js
const API_CONFIG = {
  BASE_URL: 'https://your-deployed-api-domain.com/api/v1', // Update with your deployed API URL
  TIMEOUT: 10000,
  HEADERS: {
    'Content-Type': 'application/json',
  }
}

// API client with authentication
class ApiClient {
  constructor() {
    this.baseURL = API_CONFIG.BASE_URL
    this.token = null
  }

  setToken(token) {
    this.token = token
    localStorage.setItem('auth_token', token)
  }

  getToken() {
    return this.token || localStorage.getItem('auth_token')
  }

  clearToken() {
    this.token = null
    localStorage.removeItem('auth_token')
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`
    const token = this.getToken()
    
    const config = {
      headers: {
        ...API_CONFIG.HEADERS,
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
      ...options,
    }

    try {
      const response = await fetch(url, config)
      
      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || `HTTP ${response.status}`)
      }
      
      return await response.json()
    } catch (error) {
      console.error(`API Error (${endpoint}):`, error)
      throw error
    }
  }

  // Authentication methods
  async login(email, password) {
    const response = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    })
    
    if (response.data?.session?.access_token) {
      this.setToken(response.data.session.access_token)
    }
    
    return response
  }

  async register(userData) {
    const response = await this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData)
    })
    
    if (response.data?.session?.access_token) {
      this.setToken(response.data.session.access_token)
    }
    
    return response
  }

  async logout() {
    await this.request('/auth/logout', { method: 'POST' })
    this.clearToken()
  }

  async getProfile() {
    return await this.request('/auth/profile')
  }

  // Course methods
  async getCourses(params = {}) {
    const queryString = new URLSearchParams(params).toString()
    return await this.request(`/courses${queryString ? `?${queryString}` : ''}`)
  }

  async getCourse(courseId) {
    return await this.request(`/courses/${courseId}`)
  }

  async enrollInCourse(courseId) {
    return await this.request(`/courses/${courseId}/enroll`, { method: 'POST' })
  }

  async getCourseProgress(courseId) {
    return await this.request(`/courses/${courseId}/progress`)
  }

  // Lesson methods
  async getLesson(lessonId) {
    return await this.request(`/lessons/${lessonId}`)
  }

  async updateLessonProgress(lessonId, watchTime) {
    return await this.request(`/lessons/${lessonId}/progress`, {
      method: 'POST',
      body: JSON.stringify({ watchTime })
    })
  }

  async completeLesson(lessonId, quizScore = null) {
    return await this.request(`/lessons/${lessonId}/complete`, {
      method: 'POST',
      body: JSON.stringify({ quizScore })
    })
  }

  // User dashboard
  async getDashboard() {
    return await this.request('/users/dashboard')
  }
}

// Export singleton instance
export const apiClient = new ApiClient()
```

---

## 🔐 **Authentication Hook**

Create a React hook for authentication:

```javascript
// hooks/useAuth.js
import { useState, useEffect, createContext, useContext } from 'react'
import { apiClient } from '../lib/api-config'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    checkAuthStatus()
  }, [])

  const checkAuthStatus = async () => {
    try {
      const token = apiClient.getToken()
      if (token) {
        const response = await apiClient.getProfile()
        setUser(response.data)
      }
    } catch (error) {
      console.error('Auth check failed:', error)
      apiClient.clearToken()
    } finally {
      setLoading(false)
    }
  }

  const login = async (email, password) => {
    setLoading(true)
    setError(null)
    try {
      const response = await apiClient.login(email, password)
      setUser(response.data.user)
      return response
    } catch (error) {
      setError(error.message)
      throw error
    } finally {
      setLoading(false)
    }
  }

  const register = async (userData) => {
    setLoading(true)
    setError(null)
    try {
      const response = await apiClient.register({
        email: userData.email,
        password: userData.password,
        firstName: userData.firstName,
        lastName: userData.lastName,
        experienceLevel: userData.experienceLevel
      })
      if (response.data.user) {
        setUser(response.data.user)
      }
      return response
    } catch (error) {
      setError(error.message)
      throw error
    } finally {
      setLoading(false)
    }
  }

  const logout = async () => {
    try {
      await apiClient.logout()
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      setUser(null)
      apiClient.clearToken()
    }
  }

  const value = {
    user,
    login,
    register,
    logout,
    loading,
    error,
    isAuthenticated: !!user
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
```

---

## 📚 **Courses Hook**

Hook for course-related functionality:

```javascript
// hooks/useCourses.js
import { useState, useEffect } from 'react'
import { apiClient } from '../lib/api-config'

export const useCourses = (filters = {}) => {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [pagination, setPagination] = useState(null)

  const fetchCourses = async (params = {}) => {
    setLoading(true)
    setError(null)
    try {
      const response = await apiClient.getCourses({ ...filters, ...params })
      setCourses(response.data)
      setPagination(response.pagination)
    } catch (error) {
      setError(error.message)
      console.error('Failed to fetch courses:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCourses()
  }, [JSON.stringify(filters)])

  const searchCourses = (searchTerm) => {
    fetchCourses({ search: searchTerm, page: 1 })
  }

  const filterByDifficulty = (difficulty) => {
    fetchCourses({ filter: difficulty, page: 1 })
  }

  const loadMore = () => {
    if (pagination && pagination.page < pagination.totalPages) {
      fetchCourses({ page: pagination.page + 1 })
    }
  }

  return {
    courses,
    loading,
    error,
    pagination,
    searchCourses,
    filterByDifficulty,
    loadMore,
    refresh: () => fetchCourses()
  }
}

export const useCourse = (courseId) => {
  const [course, setCourse] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (courseId) {
      fetchCourse()
    }
  }, [courseId])

  const fetchCourse = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await apiClient.getCourse(courseId)
      setCourse(response.data)
    } catch (error) {
      setError(error.message)
      console.error('Failed to fetch course:', error)
    } finally {
      setLoading(false)
    }
  }

  const enrollInCourse = async () => {
    try {
      await apiClient.enrollInCourse(courseId)
      // Refresh course data to update enrollment status
      await fetchCourse()
    } catch (error) {
      console.error('Failed to enroll in course:', error)
      throw error
    }
  }

  return {
    course,
    loading,
    error,
    enrollInCourse,
    refresh: fetchCourse
  }
}
```

---

## 📊 **Dashboard Hook**

Hook for user dashboard data:

```javascript
// hooks/useDashboard.js
import { useState, useEffect } from 'react'
import { apiClient } from '../lib/api-config'

export const useDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchDashboard = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await apiClient.getDashboard()
      setDashboardData(response.data)
    } catch (error) {
      setError(error.message)
      console.error('Failed to fetch dashboard:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDashboard()
  }, [])

  return {
    stats: dashboardData?.stats || {},
    enrolledCourses: dashboardData?.enrolledCourses || [],
    recommendedCourses: dashboardData?.recommendedCourses || [],
    loading,
    error,
    refresh: fetchDashboard
  }
}
```

---

## 🎥 **Lesson Player Hook**

Hook for lesson functionality:

```javascript
// hooks/useLesson.js
import { useState, useEffect } from 'react'
import { apiClient } from '../lib/api-config'

export const useLesson = (lessonId) => {
  const [lesson, setLesson] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (lessonId) {
      fetchLesson()
    }
  }, [lessonId])

  const fetchLesson = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await apiClient.getLesson(lessonId)
      setLesson(response.data)
    } catch (error) {
      setError(error.message)
      console.error('Failed to fetch lesson:', error)
    } finally {
      setLoading(false)
    }
  }

  const updateProgress = async (watchTime) => {
    try {
      const response = await apiClient.updateLessonProgress(lessonId, watchTime)
      // Update local lesson data with new progress
      setLesson(prev => ({
        ...prev,
        progress: {
          ...prev.progress,
          watchTime: response.data.watchTime,
          completed: response.data.completed
        }
      }))
    } catch (error) {
      console.error('Failed to update progress:', error)
    }
  }

  const completeLesson = async (quizScore = null) => {
    try {
      const response = await apiClient.completeLesson(lessonId, quizScore)
      setLesson(prev => ({
        ...prev,
        progress: {
          ...prev.progress,
          completed: true,
          completedAt: response.data.completedAt,
          quizScore: response.data.quizScore
        }
      }))
      return response.data
    } catch (error) {
      console.error('Failed to complete lesson:', error)
      throw error
    }
  }

  return {
    lesson,
    loading,
    error,
    updateProgress,
    completeLesson,
    refresh: fetchLesson
  }
}
```

---

## 🔄 **Real-time Updates (Optional)**

Add real-time progress sync using Supabase:

```javascript
// hooks/useRealTimeSync.js
import { useEffect } from 'react'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
)

export const useRealTimeSync = (userId, onProgressUpdate) => {
  useEffect(() => {
    if (!userId) return

    const subscription = supabase
      .from('user_progress')
      .on('UPDATE', payload => {
        if (payload.new.user_id === userId) {
          onProgressUpdate(payload.new)
        }
      })
      .subscribe()

    return () => {
      supabase.removeSubscription(subscription)
    }
  }, [userId, onProgressUpdate])
}
```

---

## 🚀 **Integration Examples**

### Login Form Integration:
```javascript
const LoginForm = () => {
  const { login, loading, error } = useAuth()
  const [formData, setFormData] = useState({ email: '', password: '' })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await login(formData.email, formData.password)
      // Redirect to dashboard
      window.location.href = '/dashboard'
    } catch (error) {
      // Error handled by useAuth hook
    }
  }

  // Rest of your form JSX
}
```

### Course List Integration:
```javascript
const CourseList = () => {
  const { courses, loading, searchCourses } = useCourses()

  if (loading) return <div>Loading courses...</div>

  return (
    <div>
      <input 
        type="search" 
        placeholder="Search courses..."
        onChange={(e) => searchCourses(e.target.value)}
      />
      <div className="grid grid-cols-3 gap-4">
        {courses.map(course => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  )
}
```

### Dashboard Integration:
```javascript
const Dashboard = () => {
  const { stats, enrolledCourses, loading } = useDashboard()

  if (loading) return <div>Loading dashboard...</div>

  return (
    <div>
      <DashboardStats stats={stats} />
      <div>
        <h2>Your Courses</h2>
        {enrolledCourses.map(course => (
          <CourseProgress key={course.id} course={course} />
        ))}
      </div>
    </div>
  )
}
```

---

## ⚡ **Performance Tips**

1. **Caching**: Implement client-side caching for course data
2. **Lazy Loading**: Load course images lazily
3. **Debouncing**: Debounce search inputs to reduce API calls
4. **Error Boundaries**: Wrap components in error boundaries
5. **Loading States**: Always show loading states for better UX

Your Lovable frontend is now fully connected to your API backend! 🎉