"use client"
import React, { useState } from 'react'
import { 
  Download, 
  File,
  FileText,
  Image,
  Video,
  Music,
  Archive,
  Search,
  Eye,
  Trash2,
  FolderOpen
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import LearnerDashboardLayout from '@/components/dashboard/LearnerDashboardLayout'

const DownloadsPage = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')

  const downloads = [
    {
      id: 1,
      name: "Digital Marketing Fundamentals - Module 1 Notes.pdf",
      course: "Digital Marketing Fundamentals",
      type: "pdf",
      size: "2.4 MB",
      downloadDate: "2024-09-28",
      category: "notes",
      url: "#"
    },
    {
      id: 2,
      name: "Social Media Templates Pack.zip",
      course: "Social Media Strategy",
      type: "archive",
      size: "15.7 MB",
      downloadDate: "2024-09-25",
      category: "resources",
      url: "#"
    },
    {
      id: 3,
      name: "Content Creation Checklist.pdf",
      course: "Content Creation Mastery",
      type: "pdf",
      size: "1.2 MB",
      downloadDate: "2024-09-22",
      category: "checklist",
      url: "#"
    },
    {
      id: 4,
      name: "Email Marketing Campaign Video.mp4",
      course: "Email Marketing Pro",
      type: "video",
      size: "45.8 MB",
      downloadDate: "2024-09-20",
      category: "video",
      url: "#"
    },
    {
      id: 5,
      name: "SEO Audit Spreadsheet.xlsx",
      course: "SEO Optimization",
      type: "spreadsheet",
      size: "3.1 MB",
      downloadDate: "2024-09-18",
      category: "tools",
      url: "#"
    },
    {
      id: 6,
      name: "Analytics Dashboard Screenshot.png",
      course: "Web Analytics Basics",
      type: "image",
      size: "892 KB",
      downloadDate: "2024-09-15",
      category: "reference",
      url: "#"
    },
    {
      id: 7,
      name: "Course Certificate - Digital Marketing.pdf",
      course: "Digital Marketing Fundamentals",
      type: "pdf",
      size: "1.8 MB",
      downloadDate: "2024-09-10",
      category: "certificate",
      url: "#"
    },
    {
      id: 8,
      name: "Bonus Audio - Interview with Expert.mp3",
      course: "Content Creation Mastery",
      type: "audio",
      size: "28.5 MB",
      downloadDate: "2024-09-08",
      category: "bonus",
      url: "#"
    }
  ]

  const categories = [
    { id: 'all', name: 'All Files', count: downloads.length },
    { id: 'notes', name: 'Notes', count: downloads.filter(d => d.category === 'notes').length },
    { id: 'resources', name: 'Resources', count: downloads.filter(d => d.category === 'resources').length },
    { id: 'tools', name: 'Tools', count: downloads.filter(d => d.category === 'tools').length },
    { id: 'certificate', name: 'Certificates', count: downloads.filter(d => d.category === 'certificate').length },
    { id: 'video', name: 'Videos', count: downloads.filter(d => d.category === 'video').length }
  ]

  const filteredDownloads = downloads.filter(download => {
    const matchesSearch = download.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         download.course.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterType === 'all' || download.category === filterType
    return matchesSearch && matchesFilter
  })

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'pdf':
        return <FileText className="w-8 h-8 text-red-500" />
      case 'video':
        return <Video className="w-8 h-8 text-blue-500" />
      case 'audio':
        return <Music className="w-8 h-8 text-purple-500" />
      case 'image':
        return <Image className="w-8 h-8 text-green-500" />
      case 'archive':
        return <Archive className="w-8 h-8 text-yellow-500" />
      case 'spreadsheet':
        return <File className="w-8 h-8 text-emerald-500" />
      default:
        return <File className="w-8 h-8 text-gray-500" />
    }
  }


  return (
    <LearnerDashboardLayout title="Downloads">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-800">Downloads</h1>
        </div>

      {/* Search and Filters */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search downloads..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setFilterType(category.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    filterType === category.id
                      ? 'bg-[#ed874a] text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category.name} ({category.count})
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Downloads List */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Your Downloads</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredDownloads.map(download => (
              <div key={download.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    {getFileIcon(download.type)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-gray-900 truncate">{download.name}</h4>
                    <p className="text-sm text-gray-600">{download.course}</p>
                    <div className="flex items-center space-x-4 mt-1 text-xs text-gray-500">
                      <span>{download.size}</span>
                      <span>Downloaded: {download.downloadDate}</span>
                      <span className="capitalize bg-gray-100 px-2 py-1 rounded">{download.category}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="sm">
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="text-[#ed874a] hover:text-[#d76f32]">
                    <Download className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
          
          {filteredDownloads.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <FolderOpen className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No downloads found</p>
            </div>
          )}
        </CardContent>
      </Card>

      </div>
    </LearnerDashboardLayout>
  )
}

export default DownloadsPage
