import { NextRequest, NextResponse } from 'next/server'
import { handleCors } from '@/lib/api-utils'

export async function OPTIONS(request: NextRequest) {
  return handleCors(request) || new NextResponse(null, { status: 200 })
}

export async function GET(request: NextRequest) {
  const corsResponse = handleCors(request)
  if (corsResponse) return corsResponse

  const apiDocs = {
    name: 'Micro-Learning Platform API',
    version: 'v1',
    description: 'API for property investment micro-learning platform with mobile and Lovable frontend support',
    baseUrl: `${request.nextUrl.origin}/api/v1`,
    timestamp: new Date().toISOString(),
    
    endpoints: {
      authentication: {
        'POST /auth/login': 'Authenticate user with email/password',
        'POST /auth/register': 'Register new user account',
        'GET /auth/profile': 'Get user profile (requires auth)',
        'PUT /auth/profile': 'Update user profile (requires auth)',
        'POST /auth/logout': 'Logout user (requires auth)',
      },
      
      courses: {
        'GET /courses': 'List all published courses with pagination',
        'GET /courses/{id}': 'Get course details with lessons',
        'POST /courses/{id}/enroll': 'Enroll in course (requires auth)',
        'GET /courses/{id}/progress': 'Get user progress for course (requires auth)',
      },
      
      lessons: {
        'GET /lessons/{id}': 'Get lesson details with navigation (requires auth)',
        'POST /lessons/{id}/progress': 'Update lesson watch time (requires auth)',
        'POST /lessons/{id}/complete': 'Mark lesson as completed (requires auth)',
      },
      
      users: {
        'GET /users/dashboard': 'Get user dashboard data (requires auth)',
      },
    },
    
    queryParameters: {
      courses: {
        page: 'Page number for pagination (default: 1)',
        limit: 'Items per page (default: 10, max: 100)',
        search: 'Search in title and description',
        filter: 'Filter by difficulty (beginner|intermediate|advanced)',
        sort: 'Sort by field:order (e.g., title:asc, created_at:desc)',
      },
    },
    
    authentication: {
      type: 'Bearer Token',
      header: 'Authorization: Bearer <token>',
      description: 'Use the access_token from login response',
    },
    
    responseFormat: {
      success: {
        data: 'Response data',
        message: 'Success message (optional)',
        pagination: 'Pagination info for list endpoints (optional)',
      },
      error: {
        error: 'Error type',
        message: 'Error description',
        status: 'HTTP status code',
      },
    },
    
    mobileIntegration: {
      cors: 'CORS enabled for all origins',
      offlineSupport: 'Use /lessons/{id} to cache content for offline viewing',
      authentication: 'JWT tokens work across web/mobile platforms',
      sync: 'Use progress endpoints to sync offline learning progress',
    },
    
    lovableIntegration: {
      apiClient: 'Use fetch() with Authorization headers',
      realtime: 'Connect to Supabase realtime for live updates',
      deployment: 'API hosted separately from Lovable frontend',
    },
  }

  return NextResponse.json(apiDocs, {
    headers: {
      'Content-Type': 'application/json',
    },
  })
}