'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Play, Pause, CheckCircle } from 'lucide-react'

interface LessonPlayerProps {
  lesson: {
    id: string
    title: string
    videoUrl: string
    duration: number
  }
  progress: number // 0-100
  onProgressUpdate: (progress: number) => void
  onComplete: () => void
}

export function LessonPlayer({ 
  lesson, 
  progress, 
  onProgressUpdate, 
  onComplete 
}: LessonPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
    // Simulate progress update
    if (!isPlaying && progress < 100) {
      const newProgress = Math.min(100, progress + 10)
      onProgressUpdate(newProgress)
      if (newProgress >= 100) {
        onComplete()
      }
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="space-y-6">
      {/* Simple Video Player */}
      <Card>
        <CardContent className="p-0">
          <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
            {/* Mock video player */}
            <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
              <Button
                size="lg"
                onClick={handlePlayPause}
                className="rounded-full w-16 h-16"
              >
                {isPlaying ? (
                  <Pause className="h-8 w-8" />
                ) : (
                  <Play className="h-8 w-8" />
                )}
              </Button>
            </div>
            
            {/* Simple Progress Bar */}
            <div className="absolute bottom-0 left-0 right-0 bg-black/80 p-4">
              <Progress value={progress} className="h-2" />
              <div className="flex justify-between text-xs text-white mt-2">
                <span>{formatTime(Math.floor(lesson.duration * progress / 100))}</span>
                <span>{formatTime(lesson.duration)}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Lesson Info */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <CardTitle className="text-xl">{lesson.title}</CardTitle>
            {progress >= 100 && (
              <CheckCircle className="h-6 w-6 text-green-500" />
            )}
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-4">
            <span>Duration: {formatTime(lesson.duration)}</span>
            <span>•</span>
            <span>Progress: {Math.round(progress)}%</span>
          </div>
          
          {progress < 100 && (
            <Button 
              onClick={onComplete}
              disabled={progress < 90}
            >
              <CheckCircle className="h-4 w-4 mr-2" />
              Mark as Complete
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  )
}