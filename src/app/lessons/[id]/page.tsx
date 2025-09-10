import { LessonPlayer } from '@/components/course/lesson-player'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { 
  ChevronLeft, 
  ChevronRight, 
  BookOpen, 
  MessageSquare,
  Share2
} from 'lucide-react'
import Link from 'next/link'

interface PageProps {
  params: { id: string }
}

// Mock lesson data
const mockLesson = {
  id: 'lesson-1',
  title: 'Introduction to Property Investment',
  description: 'Welcome to property investment! In this lesson, you\'ll learn what property investment is, explore different types of property investments, and understand why property can be a great wealth-building tool. We\'ll cover the fundamentals that every successful property investor needs to know.',
  videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  duration: 480, // 8 minutes
  courseId: 'course-1',
  courseTitle: 'Property Investment Fundamentals',
  resources: [
    {
      title: 'Property Investment Glossary',
      type: 'pdf',
      url: '#'
    },
    {
      title: 'Investment Calculator Spreadsheet',
      type: 'spreadsheet', 
      url: '#'
    },
    {
      title: 'Property Investment Checklist',
      type: 'checklist',
      url: '#'
    }
  ],
  navigation: {
    previousLesson: null,
    nextLesson: {
      id: 'lesson-2',
      title: 'Property Investment Strategies'
    }
  }
}

const mockProgress = {
  watchTime: 120, // 2 minutes watched
  completed: false
}

const mockCourseProgress = {
  currentLesson: 1,
  totalLessons: 8,
  completedLessons: 0,
  progressPercentage: 12 // 1/8 lessons completed
}

// Mock quiz for later lessons
const mockQuiz = {
  questions: [
    {
      id: 1,
      question: 'What is the main benefit of property investment?',
      options: ['Quick returns', 'Long-term wealth building', 'No risk involved', 'Guaranteed profits'],
      correctAnswer: 1
    },
    {
      id: 2,
      question: 'Property investment requires no initial capital.',
      options: ['True', 'False'],
      correctAnswer: 1
    }
  ]
}

export default function LessonPage({ params }: PageProps) {
  const { id } = params

  const handleProgressUpdate = (watchTime: number) => {
    console.log('Progress updated:', watchTime, 'seconds')
    // In real app, this would save to API
  }

  const handleLessonComplete = () => {
    console.log('Lesson completed!')
    // In real app, this would mark lesson as complete in API
    alert('🎉 Lesson completed! Great job!')
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Course Navigation Header */}
      <div className="bg-muted/50 border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/dashboard">
                <Button variant="ghost" size="sm">
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  Back to Dashboard
                </Button>
              </Link>
              
              <div className="text-sm text-muted-foreground">
                <Link href={`/courses/${mockLesson.courseId}`} className="hover:text-primary">
                  {mockLesson.courseTitle}
                </Link>
                <span className="mx-2">•</span>
                <span>Lesson {mockCourseProgress.currentLesson} of {mockCourseProgress.totalLessons}</span>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Progress value={mockCourseProgress.progressPercentage} className="w-24" />
                <span className="text-sm font-medium">{mockCourseProgress.progressPercentage}%</span>
              </div>
              
              <Button variant="ghost" size="sm">
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <LessonPlayer
              lesson={mockLesson}
              progress={mockProgress}
              onProgressUpdate={handleProgressUpdate}
              onComplete={handleLessonComplete}
            />
            
            {/* Lesson Navigation */}
            <div className="flex items-center justify-between mt-8">
              <div>
                {mockLesson.navigation.previousLesson ? (
                  <Button variant="outline">
                    <ChevronLeft className="h-4 w-4 mr-2" />
                    Previous: {mockLesson.navigation.previousLesson.title}
                  </Button>
                ) : (
                  <div></div>
                )}
              </div>
              
              <div>
                {mockLesson.navigation.nextLesson ? (
                  <Link href={`/lessons/${mockLesson.navigation.nextLesson.id}`}>
                    <Button>
                      Next: {mockLesson.navigation.nextLesson.title}
                      <ChevronRight className="h-4 w-4 ml-2" />
                    </Button>
                  </Link>
                ) : (
                  <Button disabled>
                    Course Complete!
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Course Progress */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Course Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Overall Progress</span>
                      <span>{mockCourseProgress.progressPercentage}%</span>
                    </div>
                    <Progress value={mockCourseProgress.progressPercentage} />
                  </div>
                  
                  <div className="text-sm text-muted-foreground">
                    <p>{mockCourseProgress.completedLessons} of {mockCourseProgress.totalLessons} lessons completed</p>
                  </div>
                  
                  <Link href={`/courses/${mockLesson.courseId}`}>
                    <Button variant="outline" className="w-full">
                      <BookOpen className="h-4 w-4 mr-2" />
                      View Course
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Course Outline */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Course Lessons</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {Array.from({ length: mockCourseProgress.totalLessons }, (_, i) => (
                    <div
                      key={i}
                      className={`flex items-center space-x-3 p-2 rounded-lg text-sm ${
                        i + 1 === mockCourseProgress.currentLesson
                          ? 'bg-primary/10 text-primary'
                          : 'text-muted-foreground hover:bg-muted'
                      }`}
                    >
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                        i < mockCourseProgress.completedLessons
                          ? 'bg-accent text-white'
                          : i + 1 === mockCourseProgress.currentLesson
                          ? 'bg-primary text-white'
                          : 'bg-muted text-muted-foreground'
                      }`}>
                        {i + 1}
                      </div>
                      <span className={`flex-1 ${
                        i + 1 === mockCourseProgress.currentLesson ? 'font-medium' : ''
                      }`}>
                        {i === 0 ? mockLesson.title : `Lesson ${i + 1}`}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Notes */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Notes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <textarea
                  placeholder="Add your notes about this lesson..."
                  className="w-full h-32 p-3 text-sm border border-input rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-ring"
                />
                <Button size="sm" className="mt-2">
                  Save Notes
                </Button>
              </CardContent>
            </Card>

            {/* Help & Support */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Need Help?</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <p className="text-muted-foreground">
                    Having trouble with this lesson? We're here to help!
                  </p>
                  
                  <Button variant="outline" size="sm" className="w-full">
                    Ask a Question
                  </Button>
                  
                  <Button variant="ghost" size="sm" className="w-full">
                    Technical Support
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}