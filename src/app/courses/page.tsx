import { CourseCard } from '@/components/course/course-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Search, Filter } from 'lucide-react'
import { Course } from '@/types'

// Mock data for demonstration
const mockCourses: Course[] = [
  {
    id: '1',
    title: 'Property Investment Fundamentals',
    description: 'Learn the essential foundations of property investment, including market analysis, financing options, and risk assessment strategies. Perfect for beginners who want to start their property investment journey with confidence.',
    thumbnail: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&w=800&q=80',
    difficulty: 'beginner',
    duration: 1800,
    lessonCount: 8,
    isPublished: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Buy-to-Let Investment Strategies',
    description: 'Master the art of buy-to-let property investments. Learn about rental yields, tenant management, property management, and how to build a profitable buy-to-let portfolio.',
    thumbnail: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&w=800&q=80',
    difficulty: 'intermediate',
    duration: 2700,
    lessonCount: 12,
    isPublished: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Commercial Property Investment',
    description: 'Explore the world of commercial real estate investment. Learn about office buildings, retail spaces, industrial properties, and advanced valuation methods for commercial assets.',
    thumbnail: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&w=800&q=80',
    difficulty: 'advanced',
    duration: 3600,
    lessonCount: 15,
    isPublished: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '4',
    title: 'Property Market Analysis',
    description: 'Learn how to analyze property markets like a pro. Understand supply and demand factors, identify growth areas, and spot emerging investment opportunities before others.',
    thumbnail: 'https://images.unsplash.com/photo-1611348586804-61bf6c080437?ixlib=rb-4.0.3&w=800&q=80',
    difficulty: 'intermediate',
    duration: 2400,
    lessonCount: 10,
    isPublished: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '5',
    title: 'Property Financing Mastery',
    description: 'Master the complex world of property financing. Learn about different mortgage products, alternative financing options, and how to structure deals for maximum returns.',
    thumbnail: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&w=800&q=80',
    difficulty: 'advanced',
    duration: 3300,
    lessonCount: 14,
    isPublished: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '6',
    title: 'First-Time Property Buyer Guide',
    description: 'Complete guide for first-time property buyers. From saving for a deposit to completing your first purchase, this course covers everything you need to know.',
    thumbnail: 'https://images.unsplash.com/photo-1560520031-3a4dc4e9de0c?ixlib=rb-4.0.3&w=800&q=80',
    difficulty: 'beginner',
    duration: 2100,
    lessonCount: 9,
    isPublished: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
]

export default function CoursesPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <div className="bg-gradient-to-br from-primary/5 to-accent/5 py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center mb-4">
            Property Investment Courses
          </h1>
          <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto">
            Master property investment with our expert-designed courses. 
            From beginner fundamentals to advanced strategies.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Search and Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search courses..." 
              className="pl-10"
            />
          </div>
          
          <div className="flex gap-2">
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              All Levels
            </Button>
            <Button variant="outline">
              Sort: Popular
            </Button>
          </div>
        </div>

        {/* Filter Badges */}
        <div className="flex flex-wrap gap-2 mb-8">
          <Badge variant="secondary" className="cursor-pointer hover:bg-primary hover:text-white">
            All ({mockCourses.length})
          </Badge>
          <Badge variant="outline" className="cursor-pointer hover:bg-accent hover:text-white">
            Beginner ({mockCourses.filter(c => c.difficulty === 'beginner').length})
          </Badge>
          <Badge variant="outline" className="cursor-pointer hover:bg-accent hover:text-white">
            Intermediate ({mockCourses.filter(c => c.difficulty === 'intermediate').length})
          </Badge>
          <Badge variant="outline" className="cursor-pointer hover:bg-accent hover:text-white">
            Advanced ({mockCourses.filter(c => c.difficulty === 'advanced').length})
          </Badge>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {mockCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onEnroll={(courseId) => {
                console.log('Enroll in course:', courseId)
                alert(`Enrolling in course: ${course.title}`)
              }}
              onContinue={(courseId) => {
                console.log('Continue course:', courseId)
                window.location.href = `/courses/${courseId}`
              }}
            />
          ))}
        </div>

        {/* Load More */}
        <div className="text-center">
          <Button variant="outline" size="lg">
            Load More Courses
          </Button>
        </div>

        {/* Help Section */}
        <div className="bg-muted rounded-lg p-8 mt-12 text-center">
          <h3 className="text-2xl font-semibold mb-4">Need Help Choosing?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Not sure which course to start with? Take our quick assessment to get personalized course recommendations based on your experience level and investment goals.
          </p>
          <Button>
            Take Assessment
          </Button>
        </div>
      </div>
    </div>
  )
}