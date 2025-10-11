"use client"
import React, { useState } from 'react'
import { 
  BookOpen, 
  Play,
  Clock,
  Star,
  Users,
  Filter,
  Search,
  ShoppingCart,
  Heart,
  Award
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import LearnerDashboardLayout from '@/components/dashboard/LearnerDashboardLayout'

const BrowseCoursesPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('popular')

  const categories = [
    { id: 'all', name: 'All Courses', count: 24 },
    { id: 'marketing', name: 'Digital Marketing', count: 8 },
    { id: 'design', name: 'Design', count: 6 },
    { id: 'development', name: 'Development', count: 5 },
    { id: 'business', name: 'Business', count: 3 },
    { id: 'photography', name: 'Photography', count: 2 }
  ]

  const courses = [
    {
      id: 1,
      title: "Advanced Digital Marketing Strategy",
      instructor: "Sarah Johnson",
      thumbnail: "/api/placeholder/300/200",
      rating: 4.9,
      studentsCount: 2340,
      duration: "8h 30m",
      lessonsCount: 45,
      level: "Advanced",
      category: "marketing",
      tags: ["SEO", "PPC", "Social Media"],
      description: "Master advanced digital marketing techniques and grow your business online",
      isBestseller: true,
      isNew: false,
      enrolled: false
    },
    {
      id: 2,
      title: "UI/UX Design Fundamentals",
      instructor: "Mike Chen",
      thumbnail: "/api/placeholder/300/200",
      rating: 4.8,
      studentsCount: 1850,
      duration: "6h 15m",
      lessonsCount: 32,
      level: "Beginner",
      category: "design",
      tags: ["Figma", "Prototyping", "User Research"],
      description: "Learn the fundamentals of user interface and user experience design",
      isBestseller: false,
      isNew: true,
      enrolled: false
    },
    {
      id: 3,
      title: "React Development Masterclass",
      instructor: "David Wilson",
      thumbnail: "/api/placeholder/300/200",
      rating: 4.7,
      studentsCount: 3200,
      duration: "12h 45m",
      lessonsCount: 68,
      level: "Intermediate",
      category: "development",
      tags: ["React", "JavaScript", "Frontend"],
      description: "Build modern web applications with React and JavaScript",
      isBestseller: true,
      isNew: false,
      enrolled: true
    },
    {
      id: 4,
      title: "Content Marketing Excellence",
      instructor: "Emma Davis",
      thumbnail: "/api/placeholder/300/200",
      rating: 4.6,
      studentsCount: 1420,
      duration: "5h 20m",
      lessonsCount: 28,
      level: "Beginner",
      category: "marketing",
      tags: ["Content Strategy", "Copywriting", "SEO"],
      description: "Create compelling content that drives engagement and conversions",
      isBestseller: false,
      isNew: false,
      enrolled: false
    },
    {
      id: 5,
      title: "Business Strategy & Planning",
      instructor: "Robert Taylor",
      thumbnail: "/api/placeholder/300/200",
      rating: 4.8,
      studentsCount: 980,
      duration: "7h 10m",
      lessonsCount: 35,
      level: "Advanced",
      category: "business",
      tags: ["Strategy", "Planning", "Leadership"],
      description: "Develop winning business strategies and lead your team to success",
      isBestseller: false,
      isNew: true,
      enrolled: false
    },
    {
      id: 6,
      title: "Photography for Beginners",
      instructor: "Lisa Garcia",
      thumbnail: "/api/placeholder/300/200",
      rating: 4.5,
      studentsCount: 750,
      duration: "4h 30m",
      lessonsCount: 22,
      level: "Beginner",
      category: "photography",
      tags: ["DSLR", "Composition", "Lighting"],
      description: "Learn the basics of photography and capture stunning images",
      isBestseller: false,
      isNew: false,
      enrolled: false
    }
  ]


  const filteredCourses = courses.filter(course => {
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  const sortedCourses = [...filteredCourses].sort((a, b) => {
    switch (sortBy) {
      case 'popular':
        return b.studentsCount - a.studentsCount
      case 'rating':
        return b.rating - a.rating
      case 'newest':
        return b.isNew ? 1 : -1
      default:
        return 0
    }
  })

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner':
        return 'text-green-600 bg-green-100'
      case 'Intermediate':
        return 'text-yellow-600 bg-yellow-100'
      case 'Advanced':
        return 'text-red-600 bg-red-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  return (
    <LearnerDashboardLayout title="Browse Courses">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-800">Browse Courses</h1>
        </div>

      {/* Search and Filters */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search courses, instructors, or topics..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <select 
              className="border border-gray-200 rounded-md px-3 py-2 text-sm"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="popular">Most Popular</option>
              <option value="rating">Highest Rated</option>
              <option value="newest">Newest</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Categories */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map(category => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedCategory === category.id
                ? 'bg-[#ed874a] text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {category.name} ({category.count})
          </button>
        ))}
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedCourses.map(course => (
          <Card key={course.id} className="hover:shadow-lg transition-shadow">
            <div className="relative">
              <div className="w-full h-48 bg-gray-200 rounded-t-lg flex items-center justify-center">
                <BookOpen className="w-12 h-12 text-gray-400" />
              </div>
              <div className="absolute top-2 left-2 flex gap-2">
                {course.isBestseller && (
                  <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                    Bestseller
                  </span>
                )}
                {course.isNew && (
                  <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                    New
                  </span>
                )}
              </div>
              <div className="absolute top-2 right-2">
                <Button variant="ghost" size="sm" className="bg-white/80 hover:bg-white">
                  <Heart className="w-4 h-4" />
                </Button>
              </div>
              <div className="absolute bottom-2 right-2">
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(course.level)}`}>
                  {course.level}
                </span>
              </div>
            </div>
            
            <CardContent className="p-4">
              <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{course.title}</h3>
              <p className="text-sm text-gray-600 mb-2">by {course.instructor}</p>
              <p className="text-sm text-gray-600 mb-3 line-clamp-2">{course.description}</p>
              
              <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                <div className="flex items-center">
                  <Clock className="w-3 h-3 mr-1" />
                  {course.duration}
                </div>
                <div className="flex items-center">
                  <BookOpen className="w-3 h-3 mr-1" />
                  {course.lessonsCount} lessons
                </div>
                <div className="flex items-center">
                  <Users className="w-3 h-3 mr-1" />
                  {course.studentsCount.toLocaleString()}
                </div>
              </div>
              
              <div className="flex items-center mb-3">
                <Star className="w-4 h-4 text-yellow-500 mr-1" />
                <span className="text-sm font-medium">{course.rating}</span>
                <span className="text-xs text-gray-500 ml-1">({course.studentsCount})</span>
              </div>
              
              <div className="flex flex-wrap gap-1 mb-3">
                {course.tags.slice(0, 3).map((tag, index) => (
                  <span key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                    {tag}
                  </span>
                ))}
              </div>
              
              <div className="flex gap-2">
                {course.enrolled ? (
                  <Button size="sm" className="flex-1 bg-green-600 hover:bg-green-700">
                    <Play className="w-4 h-4 mr-2" />
                    Continue Learning
                  </Button>
                ) : (
                  <>
                    <Button size="sm" className="flex-1 bg-[#ed874a] hover:bg-[#d76f32]">
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Enroll Now
                    </Button>
                    <Button size="sm" variant="outline">
                      Preview
                    </Button>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {sortedCourses.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <BookOpen className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No courses found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </CardContent>
        </Card>
      )}

      {/* Load More */}
      {sortedCourses.length > 0 && (
        <div className="text-center mt-8">
          <Button variant="outline" className="px-8">
            Load More Courses
          </Button>
        </div>
      )}
      </div>
    </LearnerDashboardLayout>
  )
}

export default BrowseCoursesPage
