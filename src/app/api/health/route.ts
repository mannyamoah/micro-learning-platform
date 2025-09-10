import { NextRequest, NextResponse } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase'
import { handleCors } from '@/lib/api-utils'

export async function OPTIONS(request: NextRequest) {
  return handleCors(request) || new NextResponse(null, { status: 200 })
}

export async function GET(request: NextRequest) {
  try {
    const corsResponse = handleCors(request)
    if (corsResponse) return corsResponse

    // Basic health check
    const timestamp = new Date().toISOString()
    
    // Test database connection
    let dbStatus = 'unknown'
    let dbLatency = 0
    
    try {
      const startTime = Date.now()
      const supabase = createServerSupabaseClient()
      
      // Simple query to test connection
      const { error } = await supabase
        .from('courses')
        .select('id')
        .limit(1)
      
      dbLatency = Date.now() - startTime
      dbStatus = error ? 'error' : 'healthy'
      
    } catch (error) {
      dbStatus = 'error'
      console.error('Database health check failed:', error)
    }

    const health = {
      status: 'healthy',
      timestamp,
      version: process.env.npm_package_version || '1.0.0',
      environment: process.env.NODE_ENV || 'development',
      services: {
        database: {
          status: dbStatus,
          latency: `${dbLatency}ms`
        },
        api: {
          status: 'healthy',
          uptime: process.uptime()
        }
      }
    }

    // Return error status if any service is down
    const status = dbStatus === 'healthy' ? 200 : 503
    
    return NextResponse.json(health, { 
      status,
      headers: {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0'
      }
    })

  } catch (error) {
    console.error('Health check error:', error)
    
    return NextResponse.json({
      status: 'error',
      timestamp: new Date().toISOString(),
      error: 'Health check failed'
    }, { status: 503 })
  }
}