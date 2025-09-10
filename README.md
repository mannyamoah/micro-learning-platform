# Micro-Learning Platform API

A property investment micro-learning platform with API-first architecture supporting mobile apps and Lovable frontend integration.

## 🚀 Features

- **API-First Architecture** - RESTful API with comprehensive endpoints
- **Mobile Ready** - CORS enabled, optimized for React Native/Expo
- **Lovable Compatible** - Easy frontend integration
- **Supabase Backend** - PostgreSQL database with real-time features
- **Authentication** - JWT-based auth with user profiles
- **Progress Tracking** - Lesson completion and course progress
- **Video Learning** - Video lessons with watch time tracking
- **DealFlow AI Integration** - Ready for AI-powered recommendations

## 🏗️ Architecture

```
├── Frontend Options
│   ├── Next.js Web App (current)
│   ├── React Native Mobile App
│   └── Lovable Web Frontend
├── API Layer (/api/v1)
│   ├── Authentication
│   ├── Course Management
│   ├── Progress Tracking
│   └── User Dashboard
└── Backend Services
    ├── Supabase (Database + Auth)
    ├── File Storage (Videos/Images)
    └── DealFlow AI Integration
```

## 📋 API Endpoints

### Authentication
- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/register` - User registration
- `GET /api/v1/auth/profile` - Get user profile
- `PUT /api/v1/auth/profile` - Update profile
- `POST /api/v1/auth/logout` - User logout

### Courses
- `GET /api/v1/courses` - List courses (with pagination/search/filter)
- `GET /api/v1/courses/[id]` - Get course details
- `POST /api/v1/courses/[id]/enroll` - Enroll in course
- `GET /api/v1/courses/[id]/progress` - Get course progress

### Lessons
- `GET /api/v1/lessons/[id]` - Get lesson details
- `POST /api/v1/lessons/[id]/progress` - Update watch time
- `POST /api/v1/lessons/[id]/complete` - Mark lesson complete

### Users
- `GET /api/v1/users/dashboard` - User dashboard data

### Health Check
- `GET /api/health` - API health status

## 🛠️ Quick Start

### Prerequisites
- Node.js 18+
- Supabase account
- npm or yarn

### Environment Setup

1. Copy environment template:
```bash
cp .env.local.example .env.local
```

2. Configure Supabase:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

### Development

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. API available at: `http://localhost:3000/api/v1`

## 📱 Mobile Integration

### React Native/Expo Setup

```typescript
// API client setup
const API_BASE = 'https://your-domain.com/api/v1'

const apiClient = {
  async request(endpoint: string, options: RequestInit = {}) {
    const token = await AsyncStorage.getItem('auth_token')
    
    return fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
    })
  }
}
```

## 🎨 Lovable Integration

### API Client Setup
```typescript
const API_BASE = 'https://your-api-domain.com/api/v1'

export const useAuth = () => {
  const login = async (email: string, password: string) => {
    const response = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    })
    
    const result = await response.json()
    if (result.data) {
      localStorage.setItem('auth_token', result.data.session.access_token)
      return result.data
    }
    throw new Error(result.message)
  }
}
```

## 🚀 Deployment

### Vercel Deployment
```bash
npm run build
vercel --prod
```

### Environment Variables
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` 
- `SUPABASE_SERVICE_ROLE_KEY`

Visit `/api/v1` for interactive API documentation once deployed.
