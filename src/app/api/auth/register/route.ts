import { NextResponse } from 'next/server'
import { authApi } from '@/lib/supabase'

export async function POST(request: Request) {
  try {
    const { firstName, lastName, email, password } = await request.json()

    // Validate required fields
    if (!firstName || !lastName || !email || !password) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    // Sign up user
    const result = await authApi.signUp(email, password, firstName, lastName)

    if (result.user) {
      return NextResponse.json({
        message: 'User created successfully',
        user: {
          id: result.user.id,
          email: result.user.email,
          name: `${firstName} ${lastName}`
        }
      })
    } else {
      return NextResponse.json(
        { error: 'Failed to create user' },
        { status: 400 }
      )
    }
  } catch (error: any) {
    console.error('Registration error:', error)
    return NextResponse.json(
      { error: error.message || 'Registration failed' },
      { status: 400 }
    )
  }
}