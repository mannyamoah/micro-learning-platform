'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { 
  BookOpen, 
  User, 
  Menu, 
  X, 
  Home, 
  Award, 
  BarChart3,
  Settings
} from 'lucide-react'

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false) // This would come from auth context

  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="bg-primary rounded-lg p-2">
              <BookOpen className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">
              PropertyLearn
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              href="/courses" 
              className="text-gray-600 hover:text-primary font-medium"
            >
              Courses
            </Link>
            <Link 
              href="/dashboard" 
              className="text-gray-600 hover:text-primary font-medium"
            >
              My Learning
            </Link>
            <Link 
              href="/progress" 
              className="text-gray-600 hover:text-primary font-medium"
            >
              Progress
            </Link>
          </nav>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {isLoggedIn ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Award className="h-5 w-5 text-accent" />
                  <span className="text-sm font-medium text-gray-700">1,250 pts</span>
                </div>
                <Button variant="ghost" size="sm">
                  <User className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <>
                <Button variant="ghost">Sign In</Button>
                <Button>Get Started</Button>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            <Link 
              href="/courses" 
              className="flex items-center space-x-2 text-gray-600 hover:text-primary"
            >
              <BookOpen className="h-5 w-5" />
              <span>Courses</span>
            </Link>
            <Link 
              href="/dashboard" 
              className="flex items-center space-x-2 text-gray-600 hover:text-primary"
            >
              <Home className="h-5 w-5" />
              <span>Dashboard</span>
            </Link>
            <Link 
              href="/progress" 
              className="flex items-center space-x-2 text-gray-600 hover:text-primary"
            >
              <BarChart3 className="h-5 w-5" />
              <span>Progress</span>
            </Link>
            
            {isLoggedIn ? (
              <div className="pt-4 border-t space-y-2">
                <div className="flex items-center space-x-2 text-gray-600">
                  <Award className="h-5 w-5 text-accent" />
                  <span className="text-sm">1,250 points</span>
                </div>
                <Button variant="ghost" size="sm" className="w-full justify-start">
                  <Settings className="h-4 w-4 mr-2" />
                  Profile Settings
                </Button>
              </div>
            ) : (
              <div className="pt-4 border-t space-y-2">
                <Button variant="ghost" className="w-full">Sign In</Button>
                <Button className="w-full">Get Started</Button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  )
}