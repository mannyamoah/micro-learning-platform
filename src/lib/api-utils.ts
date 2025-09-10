import { NextRequest, NextResponse } from 'next/server'
import { createServerSupabaseClient } from './supabase'

export interface ApiError {
  error: string
  message: string
  status: number
}

export interface ApiResponse<T = any> {
  data?: T
  error?: string
  message?: string
  pagination?: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

// Error response helper
export function errorResponse(message: string, status: number = 400): NextResponse<ApiError> {
  return NextResponse.json(
    {
      error: 'API_ERROR',
      message,
      status,
    },
    { status }
  )
}

// Success response helper
export function successResponse<T>(
  data: T,
  message?: string,
  status: number = 200
): NextResponse<ApiResponse<T>> {
  return NextResponse.json(
    {
      data,
      message,
    },
    { status }
  )
}

// Pagination helper
export function paginatedResponse<T>(
  data: T[],
  page: number,
  limit: number,
  total: number,
  message?: string
): NextResponse<ApiResponse<T[]>> {
  const totalPages = Math.ceil(total / limit)
  
  return NextResponse.json({
    data,
    message,
    pagination: {
      page,
      limit,
      total,
      totalPages,
    },
  })
}

// Authentication middleware
export async function withAuth(
  request: NextRequest,
  handler: (request: NextRequest, user: any) => Promise<NextResponse>
) {
  try {
    const supabase = createServerSupabaseClient()
    const { data: { user }, error } = await supabase.auth.getUser()

    if (error || !user) {
      return errorResponse('Unauthorized', 401)
    }

    return handler(request, user)
  } catch (error) {
    console.error('Auth middleware error:', error)
    return errorResponse('Internal server error', 500)
  }
}

// CORS headers for mobile/web access
export function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Max-Age': '86400',
  }
}

// Handle CORS preflight requests
export function handleCors(request: NextRequest) {
  if (request.method === 'OPTIONS') {
    return new NextResponse(null, {
      status: 200,
      headers: corsHeaders(),
    })
  }
  return null
}

// Validate request body
export async function validateRequestBody<T>(
  request: NextRequest,
  schema: (data: unknown) => T | null
): Promise<T | NextResponse<ApiError>> {
  try {
    const body = await request.json()
    const validated = schema(body)
    
    if (!validated) {
      return errorResponse('Invalid request body', 400)
    }
    
    return validated
  } catch (error) {
    return errorResponse('Invalid JSON body', 400)
  }
}

// Get query parameters with defaults
export function getQueryParams(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  
  return {
    page: parseInt(searchParams.get('page') || '1'),
    limit: Math.min(parseInt(searchParams.get('limit') || '10'), 100), // Max 100 items
    search: searchParams.get('search') || undefined,
    sort: searchParams.get('sort') || undefined,
    filter: searchParams.get('filter') || undefined,
  }
}