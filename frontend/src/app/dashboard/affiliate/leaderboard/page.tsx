"use client"
import React from 'react'
import { Trophy } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import AffiliateDashboardLayout from '@/components/dashboard/AffiliateDashboardLayout'

const LeaderboardPage = () => {
  const leaderboardData = [
    {
      rank: 1,
      name: "Ezekiel Numo",
      level: "Diamond Star",
      totalAmount: "***** USD",
      award: "🏆"
    },
    {
      rank: 2,
      name: "Okeke Vivian Vivian",
      level: "Diamond Star",
      totalAmount: "***** USD",
      award: "🥈"
    },
    {
      rank: 3,
      name: "Amarachi Miracle Onwuka",
      level: "Diamond Star",
      totalAmount: "***** USD",
      award: "🥉"
    },
    {
      rank: 4,
      name: "Mary Okine Andoh",
      level: "Diamond Star",
      totalAmount: "***** USD",
      award: "🏆"
    },
    {
      rank: 5,
      name: "Chukwuekwu precious Cyril",
      level: "Diamond Star",
      totalAmount: "***** USD",
      award: "🏆"
    },
    {
      rank: 6,
      name: "Belle ⭐ Graham ⭐",
      level: "Platinum Prodigy",
      totalAmount: "***** USD",
      award: "🏆"
    },
    {
      rank: 7,
      name: "Jennifer Asabea",
      level: "Golden Champion",
      totalAmount: "***** USD",
      award: "🏆"
    },
    {
      rank: 8,
      name: "Tengen Joyceline Endam",
      level: "Radiant Ambassador",
      totalAmount: "***** USD",
      award: "🏆"
    },
    {
      rank: 9,
      name: "Louisa Donkor",
      level: "Radiant Ambassador",
      totalAmount: "***** USD",
      award: "🏆"
    },
    {
      rank: 10,
      name: "You (Riches Adusei)",
      level: "Basic Affiliate",
      totalAmount: "58.00 USD",
      award: "🏆",
      isCurrentUser: true
    }
  ]

  return (
    <AffiliateDashboardLayout title="Leaderboard">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Leaderboard</CardTitle>
        </CardHeader>
        <CardContent>
          {/* Mobile Cards - Hidden on desktop */}
          <div className="block lg:hidden space-y-4">
            {leaderboardData.map((affiliate) => (
              <div 
                key={affiliate.rank}
                className={`bg-white rounded-lg shadow-sm border border-gray-200 p-4 ${
                  affiliate.isCurrentUser ? 'ring-2 ring-gray-300' : ''
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center justify-center w-10 h-10 bg-gray-100 rounded-full">
                      <span className="text-sm font-semibold text-gray-700">#{affiliate.rank}</span>
                    </div>
                    <div>
                      <h3 className={`text-base font-medium ${
                        affiliate.isCurrentUser ? 'font-semibold text-gray-900' : 'text-gray-900'
                      }`}>
                        {affiliate.name}
                      </h3>
                      <p className="text-sm text-gray-500">{affiliate.level}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-semibold text-gray-900">{affiliate.totalAmount}</div>
                    <div className="text-xl">{affiliate.award}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table - Hidden on mobile */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 text-gray-900">
                  <th className="text-left py-3 px-4 font-medium">Rank</th>
                  <th className="text-left py-3 px-4 font-medium">Affiliate</th>
                  <th className="text-left py-3 px-4 font-medium">Level</th>
                  <th className="text-left py-3 px-4 font-medium">Total Amount</th>
                  <th className="text-left py-3 px-4 font-medium">Award</th>
                </tr>
              </thead>
              <tbody>
                {leaderboardData.map((affiliate) => (
                  <tr 
                    key={affiliate.rank} 
                    className={`border-b border-gray-100 ${
                      affiliate.isCurrentUser ? 'bg-gray-50' : 'hover:bg-gray-50'
                    }`}
                  >
                    <td className="py-3 px-4 text-gray-700">{affiliate.rank}</td>
                    <td className="py-3 px-4">
                      <span className={`${affiliate.isCurrentUser ? 'font-semibold text-gray-900' : 'text-gray-900'}`}>
                        {affiliate.name}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-600">{affiliate.level}</td>
                    <td className="py-3 px-4 text-gray-900">{affiliate.totalAmount}</td>
                    <td className="py-3 px-4 text-center text-xl">{affiliate.award}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </AffiliateDashboardLayout>
  )
}

export default LeaderboardPage
