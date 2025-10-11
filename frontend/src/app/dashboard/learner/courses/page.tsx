"use client"
import React, { useState } from 'react'
import Link from 'next/link'
import { 
  BookOpen, 
  Play,
  Clock,
  CheckCircle,
  Star,
  Filter,
  Search,
  Calendar,
  Users,
  Download,
  MoreVertical
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import LearnerDashboardLayout from '@/components/dashboard/LearnerDashboardLayout'

const MyCoursesPage = () => {
  const [filterStatus, setFilterStatus] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const courses = [
    {
      id: 1,
      title: "Digital Marketing Fundamentals",
      instructor: "John Doe",
      thumbnail: "/api/placeholder/300/200",
      progress: 75,
      totalLessons: 24,
      completedLessons: 18,
      duration: "4h 30m",
      rating: 4.8,
      enrolledDate: "2024-08-15",
      lastAccessed: "2024-09-28",
      status: "in-progress",
      category: "Marketing",
      difficulty: "Beginner",
      nextLesson: "Email Marketing Strategies"
    },
    {
      id: 2,
      title: "Social Media Strategy",
      instructor: "Jane Smith",
      thumbnail: "/api/placeholder/300/200",
      progress: 45,
      totalLessons: 18,
      completedLessons: 8,
      duration: "3h 15m",
      rating: 4.6,
      enrolledDate: "2024-09-01",
      lastAccessed: "2024-09-27",
      status: "in-progress",
      category: "Marketing",
      difficulty: "Intermediate",
      nextLesson: "Instagram Growth Tactics"
    },
    {
      id: 3,
      title: "Content Creation Mastery",
      instructor: "Mike Johnson",
      thumbnail: "/api/placeholder/300/200",
      progress: 90,
      totalLessons: 20,
      completedLessons: 18,
      duration: "5h 45m",
      rating: 4.9,
      enrolledDate: "2024-07-20",
      lastAccessed: "2024-09-26",
      status: "in-progress",
      category: "Content",
      difficulty: "Advanced",
      nextLesson: "Final Project Review"
    },
    {
      id: 4,
      title: "Email Marketing Pro",
      instructor: "Sarah Wilson",
      thumbnail: "/api/placeholder/300/200",
      progress: 100,
      totalLessons: 15,
      completedLessons: 15,
      duration: "2h 30m",
      rating: 4.7,
      enrolledDate: "2024-06-10",
      lastAccessed: "2024-08-15",
      status: "completed",
      category: "Marketing",
      difficulty: "Intermediate",
      certificateEarned: true
    },
    {
      id: 5,
      title: "SEO Optimization",
      instructor: "David Brown",
      thumbnail: "/api/placeholder/300/200",
      progress: 100,
      totalLessons: 22,
      completedLessons: 22,
      duration: "6h 15m",
      rating: 4.8,
      enrolledDate: "2024-05-05",
      lastAccessed: "2024-07-20",
      status: "completed",
      category: "SEO",
      difficulty: "Advanced",
      certificateEarned: true
    },
    {
      id: 6,
      title: "Web Analytics Basics",
      instructor: "Lisa Garcia",
      thumbnail: "/api/placeholder/300/200",
      progress: 20,
      totalLessons: 16,
      completedLessons: 3,
      duration: "4h 00m",
      rating: 4.5,
      enrolledDate: "2024-09-20",
      lastAccessed: "2024-09-22",
      status: "not-started",
      category: "Analytics",
      difficulty: "Beginner",
      nextLesson: "Setting up Google Analytics"
    }
  ]

  const filterOptions = [
    { value: 'all', label: 'All Courses', count: courses.length },
    { value: 'in-progress', label: 'In Progress', count: courses.filter(c => c.status === 'in-progress').length },
    { value: 'completed', label: 'Completed', count: courses.filter(c => c.status === 'completed').length },
    { value: 'not-started', label: 'Not Started', count: courses.filter(c => c.status === 'not-started').length }
  ]

  const filteredCourses = courses.filter(course => {
    const matchesFilter = filterStatus === 'all' || course.status === filterStatus
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-100'
      case 'in-progress':
        return 'text-blue-600 bg-blue-100'
      case 'not-started':
        return 'text-gray-600 bg-gray-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Completed'
      case 'in-progress':
        return 'In Progress'
      case 'not-started':
        return 'Not Started'
      default:
        return 'Unknown'
    }
  }

  return (
    <LearnerDashboardLayout title="My Courses">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-800">My Courses</h1>
        </div>

      {/* Filters and Search */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search courses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              {filterOptions.map(option => (
                <button
                  key={option.value}
                  onClick={() => setFilterStatus(option.value)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    filterStatus === option.value
                      ? 'bg-[#ed874a] text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {option.label} ({option.count})
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map(course => (
          <Card key={course.id} className="hover:shadow-lg transition-shadow">
            <div className="relative">
              <div className="w-full h-48 bg-gray-200 rounded-t-lg flex items-center justify-center">
                <BookOpen className="w-12 h-12 text-gray-400" />
              </div>
              <div className="absolute top-2 right-2">
                <Button variant="ghost" size="sm" className="bg-white/80 hover:bg-white">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </div>
              <div className="absolute bottom-2 left-2">
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(course.status)}`}>
                  {getStatusText(course.status)}
                </span>
              </div>
            </div>
            
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-gray-900 line-clamp-2">{course.title}</h3>
              </div>
              
              <p className="text-sm text-gray-600 mb-2">by {course.instructor}</p>
              
              <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                <div className="flex items-center">
                  <Clock className="w-3 h-3 mr-1" />
                  {course.duration}
                </div>
                <div className="flex items-center">
                  <Users className="w-3 h-3 mr-1" />
                  {course.completedLessons}/{course.totalLessons}
                </div>
                <div className="flex items-center">
                  <Star className="w-3 h-3 mr-1 text-yellow-500" />
                  {course.rating}
                </div>
              </div>
              
              {course.status !== 'not-started' && (
                <div className="mb-3">
                  <div className="flex justify-between text-xs text-gray-600 mb-1">
                    <span>Progress</span>
                    <span>{course.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-[#ed874a] h-2 rounded-full" 
                      style={{ width: `${course.progress}%` }}
                    ></div>
                  </div>
                </div>
              )}
              
              {course.nextLesson && course.status !== 'completed' && (
                <p className="text-xs text-gray-500 mb-3">
                  Next: {course.nextLesson}
                </p>
              )}
              
              <div className="flex gap-2">
                {course.status === 'completed' ? (
                  <>
                    <Button size="sm" variant="outline" className="flex-1">
                      <Download className="w-4 h-4 mr-2" />
                      Certificate
                    </Button>
                    <Button size="sm" variant="outline">
                      Review
                    </Button>
                  </>
                ) : (
                  <Button size="sm" className="flex-1 bg-[#ed874a] hover:bg-[#d76f32]" asChild>
                    <Link href={`/dashboard/learner/courses/${course.id}`}>
                      <Play className="w-4 h-4 mr-2" />
                      {course.status === 'not-started' ? 'Start Course' : 'Continue'}
                    </Link>
                  </Button>
                )}
              </div>
              
              <div className="mt-3 pt-3 border-t text-xs text-gray-500">
                <div className="flex justify-between">
                  <span>Enrolled: {course.enrolledDate}</span>
                  <span>Last: {course.lastAccessed}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredCourses.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <BookOpen className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No courses found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </CardContent>
        </Card>
      )}
      </div>
    </LearnerDashboardLayout>
  )
}

export default MyCoursesPage
