"use client"
import React, { useState } from 'react'
import { 
  BookOpen, 
  Play,
  Clock,
  Users,
  Star,
  CheckCircle,
  Download,
  Search,
  Filter,
  Video,
  FileText,
  Headphones
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import AffiliateDashboardLayout from '@/components/dashboard/AffiliateDashboardLayout'

const TutorialsPage = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'All Tutorials', count: 15 },
    { id: 'getting-started', name: 'Getting Started', count: 4 },
    { id: 'marketing', name: 'Marketing Strategies', count: 6 },
    { id: 'social-media', name: 'Social Media', count: 3 },
    { id: 'advanced', name: 'Advanced Tips', count: 2 }
  ]

  const tutorials = [
    {
      id: 1,
      title: "Getting Started as a DigiAfriq Affiliate",
      description: "Learn the basics of affiliate marketing and how to set up your DigiAfriq affiliate account for success.",
      type: "video",
      duration: "12:30",
      category: "getting-started",
      difficulty: "Beginner",
      views: 1250,
      rating: 4.8,
      thumbnail: "/api/placeholder/300/200",
      completed: true
    },
    {
      id: 2,
      title: "Creating Compelling Content That Converts",
      description: "Master the art of creating content that drives sales and builds trust with your audience.",
      type: "video",
      duration: "18:45",
      category: "marketing",
      difficulty: "Intermediate",
      views: 890,
      rating: 4.9,
      thumbnail: "/api/placeholder/300/200",
      completed: false
    },
    {
      id: 3,
      title: "Social Media Marketing for Affiliates",
      description: "Leverage Facebook, Instagram, and other platforms to promote DigiAfriq courses effectively.",
      type: "video",
      duration: "22:15",
      category: "social-media",
      difficulty: "Intermediate",
      views: 756,
      rating: 4.7,
      thumbnail: "/api/placeholder/300/200",
      completed: false
    },
    {
      id: 4,
      title: "Email Marketing Best Practices",
      description: "Build and nurture an email list that converts subscribers into course buyers.",
      type: "article",
      duration: "8 min read",
      category: "marketing",
      difficulty: "Intermediate",
      views: 634,
      rating: 4.6,
      thumbnail: "/api/placeholder/300/200",
      completed: false
    },
    {
      id: 5,
      title: "Understanding Your Affiliate Dashboard",
      description: "Navigate your dashboard like a pro and track your performance metrics effectively.",
      type: "video",
      duration: "15:20",
      category: "getting-started",
      difficulty: "Beginner",
      views: 1100,
      rating: 4.8,
      thumbnail: "/api/placeholder/300/200",
      completed: true
    },
    {
      id: 6,
      title: "Advanced Conversion Optimization Techniques",
      description: "Take your affiliate marketing to the next level with advanced strategies and tactics.",
      type: "webinar",
      duration: "45:30",
      category: "advanced",
      difficulty: "Advanced",
      views: 420,
      rating: 4.9,
      thumbnail: "/api/placeholder/300/200",
      completed: false
    }
  ]

  const featuredTutorial = {
    title: "Affiliate Marketing Masterclass 2024",
    description: "A comprehensive guide to becoming a successful DigiAfriq affiliate, covering everything from setup to advanced strategies.",
    duration: "2h 30m",
    modules: 8,
    students: 2500,
    rating: 4.9,
    instructor: "Sarah Johnson",
    thumbnail: "/api/placeholder/400/250"
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <Video className="w-4 h-4" />
      case 'article':
        return <FileText className="w-4 h-4" />
      case 'webinar':
        return <Headphones className="w-4 h-4" />
      default:
        return <BookOpen className="w-4 h-4" />
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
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

  const filteredTutorials = tutorials.filter(tutorial => {
    const matchesSearch = tutorial.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tutorial.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || tutorial.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <AffiliateDashboardLayout title="Affiliate Tutorials">
      {/* Featured Tutorial */}
      <Card className="mb-8 bg-gradient-to-r from-[#ed874a]/10 to-[#d76f32]/10 border-[#ed874a]/20">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row items-center space-y-4 lg:space-y-0 lg:space-x-6">
            <div className="w-full lg:w-80 h-48 bg-gray-200 rounded-lg flex items-center justify-center">
              <Play className="w-16 h-16 text-[#ed874a]" />
            </div>
            <div className="flex-1">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#ed874a] text-white mb-2">
                Featured
              </span>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{featuredTutorial.title}</h2>
              <p className="text-gray-600 mb-4">{featuredTutorial.description}</p>
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4">
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  {featuredTutorial.duration}
                </div>
                <div className="flex items-center">
                  <BookOpen className="w-4 h-4 mr-1" />
                  {featuredTutorial.modules} modules
                </div>
                <div className="flex items-center">
                  <Users className="w-4 h-4 mr-1" />
                  {featuredTutorial.students} students
                </div>
                <div className="flex items-center">
                  <Star className="w-4 h-4 mr-1 text-yellow-500" />
                  {featuredTutorial.rating}
                </div>
              </div>
              <Button className="bg-[#ed874a] hover:bg-[#d76f32]">
                <Play className="w-4 h-4 mr-2" />
                Start Learning
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Search and Filter */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search tutorials..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <select 
              className="border border-gray-200 rounded-md px-3 py-2 text-sm"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map(category => (
                <option key={category.id} value={category.id}>
                  {category.name} ({category.count})
                </option>
              ))}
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

      {/* Tutorials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTutorials.map(tutorial => (
          <Card key={tutorial.id} className="hover:shadow-lg transition-shadow">
            <div className="relative">
              <div className="w-full h-48 bg-gray-200 rounded-t-lg flex items-center justify-center">
                {getTypeIcon(tutorial.type)}
              </div>
              {tutorial.completed && (
                <div className="absolute top-2 right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-white" />
                </div>
              )}
              <div className="absolute bottom-2 left-2 flex items-center space-x-2">
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(tutorial.difficulty)}`}>
                  {tutorial.difficulty}
                </span>
              </div>
            </div>
            
            <CardContent className="p-4">
              <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{tutorial.title}</h3>
              <p className="text-sm text-gray-600 mb-3 line-clamp-2">{tutorial.description}</p>
              
              <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                <div className="flex items-center">
                  <Clock className="w-3 h-3 mr-1" />
                  {tutorial.duration}
                </div>
                <div className="flex items-center">
                  <Users className="w-3 h-3 mr-1" />
                  {tutorial.views}
                </div>
                <div className="flex items-center">
                  <Star className="w-3 h-3 mr-1 text-yellow-500" />
                  {tutorial.rating}
                </div>
              </div>
              
              <Button 
                className={`w-full ${
                  tutorial.completed 
                    ? 'bg-green-600 hover:bg-green-700' 
                    : 'bg-[#ed874a] hover:bg-[#d76f32]'
                }`}
              >
                {tutorial.completed ? (
                  <>
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Completed
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 mr-2" />
                    Start Tutorial
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredTutorials.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <BookOpen className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No tutorials found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </CardContent>
        </Card>
      )}

      {/* Learning Progress */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Your Learning Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-[#ed874a] mb-1">2</div>
              <div className="text-sm text-gray-600">Completed</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600 mb-1">4</div>
              <div className="text-sm text-gray-600">In Progress</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-600 mb-1">9</div>
              <div className="text-sm text-gray-600">Not Started</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600 mb-1">13%</div>
              <div className="text-sm text-gray-600">Overall Progress</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </AffiliateDashboardLayout>
  )
}

export default TutorialsPage
