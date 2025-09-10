import { NextRequest } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase'
import { errorResponse, successResponse, withAuth, handleCors } from '@/lib/api-utils'

export async function OPTIONS(request: NextRequest) {
  return handleCors(request) || new Response(null, { status: 200 })
}

export async function POST(request: NextRequest) {
  const corsResponse = handleCors(request)
  if (corsResponse) return corsResponse

  return withAuth(request, async (request, user) => {
    try {
      const supabase = createServerSupabaseClient()

      const { error } = await supabase.auth.signOut()

      if (error) {
        return errorResponse('Logout failed', 400)
      }

      return successResponse(null, 'Logout successful')

    } catch (error) {
      console.error('Logout error:', error)
      return errorResponse('Internal server error', 500)
    }
  })
}