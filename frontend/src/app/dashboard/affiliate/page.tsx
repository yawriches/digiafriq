"use client"
import React from 'react'
import Link from 'next/link'
import { 
  DollarSign, 
  TrendingUp, 
  Users, 
  Mail, 
  MousePointer, 
  X,
  BarChart3,
  Activity,
  CreditCard,
  Link as LinkIcon,
  Star,
  Target,
  Award,
  UserPlus,
  GraduationCap,
  Copy,
  ExternalLink,
  Gift
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import AffiliateDashboardLayout from '@/components/dashboard/AffiliateDashboardLayout'

const AffiliateDashboard = () => {
  const statsCards = [
    {
      title: "Balance",
      value: "0.00 USD",
      icon: DollarSign,
      color: "text-green-600",
      bgColor: "bg-green-50",
      iconBg: "bg-green-100"
    },
    {
      title: "Overall Earnings", 
      value: "58.00 USD",
      icon: TrendingUp,
      color: "text-blue-600",
      bgColor: "bg-blue-50", 
      iconBg: "bg-blue-100"
    },
    {
      title: "Total Sales",
      value: "4",
      icon: BarChart3,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      iconBg: "bg-purple-100"
    }
  ]

  return (
    <AffiliateDashboardLayout title="Dashboard">
      {/* Welcome Message Section */}
      <div className="mb-6">
        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            Welcome back, Riches!
          </h2>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 w-full sm:w-auto">
          <input 
            type="date" 
            className="border border-gray-200 rounded-md px-3 py-2 text-sm w-full sm:w-auto"
            placeholder="Start date"
          />
          <span className="text-gray-500 hidden sm:inline">-</span>
          <input 
            type="date" 
            className="border border-gray-200 rounded-md px-3 py-2 text-sm w-full sm:w-auto"
            placeholder="End date"
          />
          <Button className="bg-white hover:bg-gray-50 text-gray-900 border border-gray-300 w-full sm:w-auto">
            Filter
          </Button>
        </div>
        <Button variant="outline" className="text-[#ed874a] border-[#ed874a] w-full sm:w-auto">
          View All
        </Button>
      </div>

      {/* Stats Grid - Mobile optimized */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mb-8">
        {statsCards.map((stat, index) => (
          <Card key={index} className="relative overflow-hidden">
            <CardContent className="p-4 lg:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                  <p className="text-xl lg:text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`w-10 h-10 lg:w-12 lg:h-12 rounded-lg ${stat.iconBg} flex items-center justify-center`}>
                  <stat.icon className={`w-5 h-5 lg:w-6 lg:h-6 ${stat.color}`} />
                </div>
              </div>
              <div className="flex justify-end mt-3 lg:mt-4">
                <Button variant="ghost" size="sm" className="text-[#ed874a] hover:text-[#d76f32] text-xs lg:text-sm">
                  View All
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Additional Content Area */}
      <div className="mb-8">
        <Card className="h-full">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12 text-gray-500">
              <Activity className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg mb-2">No recent activity to display</p>
              <p className="text-sm">Your recent referrals and activities will appear here</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Referral Links Section - Mobile optimized */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
        <Card className="border border-gray-200 hover:border-gray-300 transition-colors">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-semibold text-gray-900 flex items-center">
              <GraduationCap className="w-5 h-5 mr-2 text-blue-600" />
              Refer a Learner
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 lg:space-y-4">
            <p className="text-sm text-gray-600">
              Share courses with learners and earn commission when they enroll and complete courses.
            </p>
            <div className="p-3 bg-gray-50 rounded-lg border">
              <p className="text-xs font-medium text-gray-700 mb-1">Your Referral Link:</p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-2">
                <code className="flex-1 text-xs bg-white p-2 rounded border text-gray-800 font-mono break-all">
                  https://digiafriq.com/ref/your-code
                </code>
                <Button size="sm" variant="outline" className="border-gray-300 w-full sm:w-auto">
                  <Copy className="w-3 h-3 mr-1" />
                  Copy
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-gray-200 hover:border-gray-300 transition-colors">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-semibold text-gray-900 flex items-center">
              <UserPlus className="w-5 h-5 mr-2 text-green-600" />
              Refer an Affiliate
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 lg:space-y-4">
            <p className="text-sm text-gray-600">
              Invite other affiliates to join our platform and earn bonuses when they start earning.
            </p>
            <div className="p-3 bg-gray-50 rounded-lg border">
              <p className="text-xs font-medium text-gray-700 mb-1">Your Affiliate Link:</p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-2">
                <code className="flex-1 text-xs bg-white p-2 rounded border text-gray-800 font-mono break-all">
                  https://digiafriq.com/affiliate/ref/your-code
                </code>
                <Button size="sm" variant="outline" className="border-gray-300 w-full sm:w-auto">
                  <Copy className="w-3 h-3 mr-1" />
                  Copy
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AffiliateDashboardLayout>
  )
}

export default AffiliateDashboard
