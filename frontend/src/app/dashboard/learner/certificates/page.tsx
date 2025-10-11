"use client"
import React, { useState } from 'react'
import { 
  Award, 
  Download,
  Share2,
  CheckCircle,
  Search,
  ExternalLink,
  Clock
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import LearnerDashboardLayout from '@/components/dashboard/LearnerDashboardLayout'

const CertificatesPage = () => {
  const [searchTerm, setSearchTerm] = useState('')

  const certificates = [
    {
      id: 1,
      courseTitle: "Digital Marketing Fundamentals",
      instructor: "John Doe",
      completionDate: "2024-08-20",
      issueDate: "2024-08-21",
      certificateId: "DM-FUND-2024-001",
      grade: "A+",
      score: 95,
      duration: "4h 30m",
      skills: ["SEO", "PPC", "Social Media Marketing", "Analytics"],
      status: "issued",
      credentialUrl: "https://digiafriq.com/certificates/DM-FUND-2024-001",
      verified: true,
      thumbnail: "/api/placeholder/400/300"
    },
    {
      id: 2,
      courseTitle: "Email Marketing Pro",
      instructor: "Sarah Wilson",
      completionDate: "2024-07-15",
      issueDate: "2024-07-16",
      certificateId: "EM-PRO-2024-002",
      grade: "A",
      score: 88,
      duration: "2h 30m",
      skills: ["Email Automation", "Campaign Design", "Analytics", "Segmentation"],
      status: "issued",
      credentialUrl: "https://digiafriq.com/certificates/EM-PRO-2024-002",
      verified: true,
      thumbnail: "/api/placeholder/400/300"
    },
    {
      id: 3,
      courseTitle: "SEO Optimization",
      instructor: "David Brown",
      completionDate: "2024-06-10",
      issueDate: "2024-06-11",
      certificateId: "SEO-OPT-2024-003",
      grade: "A+",
      score: 92,
      duration: "6h 15m",
      skills: ["Technical SEO", "Content Optimization", "Link Building", "Analytics"],
      status: "issued",
      credentialUrl: "https://digiafriq.com/certificates/SEO-OPT-2024-003",
      verified: true,
      thumbnail: "/api/placeholder/400/300"
    },
    {
      id: 4,
      courseTitle: "Content Creation Mastery",
      instructor: "Mike Johnson",
      completionDate: "2024-09-25",
      issueDate: "pending",
      certificateId: "CC-MAST-2024-004",
      grade: "A",
      score: 89,
      duration: "5h 45m",
      skills: ["Content Strategy", "Video Creation", "Copywriting", "Brand Voice"],
      status: "processing",
      credentialUrl: null,
      verified: false,
      thumbnail: "/api/placeholder/400/300"
    }
  ]


  // Only show issued certificates (earned certificates available for download)
  const earnedCertificates = certificates.filter(cert => {
    const matchesSearch = cert.courseTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cert.instructor.toLowerCase().includes(searchTerm.toLowerCase())
    const isEarned = cert.status === 'issued'
    return matchesSearch && isEarned
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'issued':
        return 'text-green-600 bg-green-100'
      case 'processing':
        return 'text-yellow-600 bg-yellow-100'
      case 'pending':
        return 'text-gray-600 bg-gray-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'A+':
        return 'text-green-600 bg-green-100'
      case 'A':
        return 'text-blue-600 bg-blue-100'
      case 'B+':
        return 'text-yellow-600 bg-yellow-100'
      case 'B':
        return 'text-orange-600 bg-orange-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  const handleShare = (certificate: { courseTitle: string; credentialUrl: string | null }) => {
    if (certificate.credentialUrl === null) {
      alert('Certificate URL is not available yet.');
      return;
    }
    
    if (navigator.share) {
      navigator.share({
        title: `${certificate.courseTitle} Certificate`,
        text: `I just completed ${certificate.courseTitle} and earned my certificate!`,
        url: certificate.credentialUrl
      })
    } else {
      // Fallback to copying URL
      navigator.clipboard.writeText(certificate.credentialUrl)
      alert('Certificate URL copied to clipboard!')
    }
  }

  return (
    <LearnerDashboardLayout title="My Certificates">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-800">My Certificates</h1>
        </div>

        <div>
          {/* Search and Filter */}
          <Card className="mb-6">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search certificates..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Certificates Grid */}
          <div className="space-y-6">
            {earnedCertificates.map(certificate => (
              <Card key={certificate.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    {/* Certificate Preview */}
                    <div className="w-full md:w-48 h-36 bg-gradient-to-br from-[#ed874a] to-[#d76f32] rounded-lg flex items-center justify-center relative">
                      <div className="text-center text-white">
                        <Award className="w-12 h-12 mx-auto mb-2" />
                        <p className="text-sm font-medium">Certificate</p>
                        <p className="text-xs opacity-90">of Completion</p>
                      </div>
                      {certificate.verified && (
                        <div className="absolute top-2 right-2">
                          <CheckCircle className="w-5 h-5 text-white" />
                        </div>
                      )}
                    </div>

                    {/* Certificate Details */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-1">{certificate.courseTitle}</h3>
                          <p className="text-sm text-gray-600">by {certificate.instructor}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getGradeColor(certificate.grade)}`}>
                            {certificate.grade}
                          </span>
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(certificate.status)}`}>
                            {certificate.status === 'issued' ? 'Issued' : certificate.status === 'processing' ? 'Processing' : 'Pending'}
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-3">
                        <div>
                          <span className="font-medium">Completed:</span> {certificate.completionDate}
                        </div>
                        <div>
                          <span className="font-medium">Score:</span> {certificate.score}%
                        </div>
                        <div>
                          <span className="font-medium">Duration:</span> {certificate.duration}
                        </div>
                        <div>
                          <span className="font-medium">Certificate ID:</span> {certificate.certificateId}
                        </div>
                      </div>

                      {/* Skills */}
                      <div className="mb-4">
                        <p className="text-sm font-medium text-gray-700 mb-2">Skills Earned:</p>
                        <div className="flex flex-wrap gap-2">
                          {certificate.skills.map((skill, index) => (
                            <span key={index} className="text-xs bg-[#ed874a]/10 text-[#ed874a] px-2 py-1 rounded">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2">
                        {certificate.status === 'issued' ? (
                          <>
                            <Button size="sm" className="bg-[#ed874a] hover:bg-[#d76f32]">
                              <Download className="w-4 h-4 mr-2" />
                              Download
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => handleShare(certificate)}>
                              <Share2 className="w-4 h-4 mr-2" />
                              Share
                            </Button>
                            <Button size="sm" variant="outline">
                              <ExternalLink className="w-4 h-4 mr-2" />
                              Verify
                            </Button>
                          </>
                        ) : (
                          <Button size="sm" variant="outline" disabled>
                            <Clock className="w-4 h-4 mr-2" />
                            {certificate.status === 'processing' ? 'Processing...' : 'Pending'}
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {earnedCertificates.length === 0 && (
            <Card>
              <CardContent className="p-8 text-center">
                <Award className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No certificates available</h3>
                <p className="text-gray-600">Complete courses to earn certificates for download</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </LearnerDashboardLayout>
  )
}

export default CertificatesPage
