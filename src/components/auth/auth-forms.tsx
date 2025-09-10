'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { 
  Eye, 
  EyeOff, 
  Mail, 
  Lock, 
  User,
  TrendingUp,
  CheckCircle
} from 'lucide-react'

interface AuthFormsProps {
  mode: 'login' | 'register'
  onSubmit: (data: any) => void
  isLoading?: boolean
}

export function AuthForms({ mode, onSubmit, isLoading }: AuthFormsProps) {
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    experienceLevel: 'beginner'
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  const isRegister = mode === 'register'

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 to-accent/5 px-4">
      <div className="max-w-md w-full space-y-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">
            {isRegister ? 'Start Your Property Investment Journey' : 'Welcome Back'}
          </h1>
          <p className="text-gray-600 mt-2">
            {isRegister 
              ? 'Join thousands of investors learning through our bite-sized courses'
              : 'Continue your learning progress'
            }
          </p>
        </div>

        {/* Benefits for Registration */}
        {isRegister && (
          <div className="grid grid-cols-1 gap-3">
            <div className="flex items-center space-x-3 p-3 bg-white rounded-lg border">
              <CheckCircle className="h-5 w-5 text-accent" />
              <span className="text-sm">Expert-designed property courses</span>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-white rounded-lg border">
              <TrendingUp className="h-5 w-5 text-primary" />
              <span className="text-sm">Track your learning progress</span>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-white rounded-lg border">
              <User className="h-5 w-5 text-yellow-500" />
              <span className="text-sm">Earn achievements and certificates</span>
            </div>
          </div>
        )}

        {/* Form */}
        <Card>
          <CardHeader>
            <CardTitle>{isRegister ? 'Create Account' : 'Sign In'}</CardTitle>
            <CardDescription>
              {isRegister 
                ? 'Get started with your free account'
                : 'Sign in to continue your learning'
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name Fields (Register Only) */}
              {isRegister && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      type="text"
                      placeholder="John"
                      value={formData.firstName}
                      onChange={(e) => setFormData(prev => ({ 
                        ...prev, 
                        firstName: e.target.value 
                      }))}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      type="text"
                      placeholder="Doe"
                      value={formData.lastName}
                      onChange={(e) => setFormData(prev => ({ 
                        ...prev, 
                        lastName: e.target.value 
                      }))}
                      required
                    />
                  </div>
                </div>
              )}

              {/* Email */}
              <div>
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    className="pl-10"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ 
                      ...prev, 
                      email: e.target.value 
                    }))}
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder={isRegister ? 'Create a strong password' : 'Enter your password'}
                    className="pl-10 pr-10"
                    value={formData.password}
                    onChange={(e) => setFormData(prev => ({ 
                      ...prev, 
                      password: e.target.value 
                    }))}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-gray-400" />
                    ) : (
                      <Eye className="h-4 w-4 text-gray-400" />
                    )}
                  </button>
                </div>
                {isRegister && (
                  <p className="text-xs text-gray-500 mt-1">
                    Must be at least 6 characters long
                  </p>
                )}
              </div>

              {/* Experience Level (Register Only) */}
              {isRegister && (
                <div>
                  <Label>Your Property Investment Experience</Label>
                  <div className="grid grid-cols-3 gap-2 mt-2">
                    {[
                      { value: 'beginner', label: 'Beginner', color: 'bg-green-100 text-green-800' },
                      { value: 'intermediate', label: 'Intermediate', color: 'bg-yellow-100 text-yellow-800' },
                      { value: 'advanced', label: 'Advanced', color: 'bg-red-100 text-red-800' }
                    ].map((level) => (
                      <button
                        key={level.value}
                        type="button"
                        onClick={() => setFormData(prev => ({ 
                          ...prev, 
                          experienceLevel: level.value 
                        }))}
                        className={`p-2 rounded-lg border-2 transition-colors ${
                          formData.experienceLevel === level.value
                            ? 'border-primary bg-primary/10'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <Badge className={level.color} variant="secondary">
                          {level.label}
                        </Badge>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <Button 
                type="submit" 
                className="w-full" 
                disabled={isLoading}
              >
                {isLoading ? 'Please wait...' : (isRegister ? 'Create Account' : 'Sign In')}
              </Button>

              {/* Toggle Mode */}
              <div className="text-center">
                <p className="text-sm text-gray-600">
                  {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
                  <a
                    href={isRegister ? '/login' : '/register'}
                    className="text-primary hover:underline font-medium"
                  >
                    {isRegister ? 'Sign In' : 'Sign Up'}
                  </a>
                </p>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Social Proof */}
        {isRegister && (
          <div className="text-center">
            <p className="text-sm text-gray-500">
              Join <span className="font-semibold text-primary">1,200+</span> property investors 
              already learning on our platform
            </p>
          </div>
        )}
      </div>
    </div>
  )
}