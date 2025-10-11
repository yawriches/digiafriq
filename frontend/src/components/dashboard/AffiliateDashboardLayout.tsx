"use client"
import React, { useState, useEffect, useRef } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { 
  Bell, 
  ChevronDown, 
  ChevronRight, 
  X,
  User,
  Settings,
  HelpCircle,
  LogOut,
  Home,
  Award,
  BarChart3,
  Activity,
  CreditCard,
  BookOpen,
  Trophy,
  Target,
  Users,
  Mail
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Image from 'next/image'
import Link from 'next/link'

interface SidebarItem {
  title: string
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
  href?: string
  submenu?: { title: string; href: string }[]
}

interface AffiliateDashboardLayoutProps {
  children: React.ReactNode
  title?: string
}

const AffiliateDashboardLayout = ({ children, title = "Dashboard" }: AffiliateDashboardLayoutProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [expandedMenus, setExpandedMenus] = useState<string[]>(['Dashboard'])
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const mobileDropdownRef = useRef<HTMLDivElement>(null)
  const desktopDropdownRef = useRef<HTMLDivElement>(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        (mobileDropdownRef.current && !mobileDropdownRef.current.contains(event.target as Node)) &&
        (desktopDropdownRef.current && !desktopDropdownRef.current.contains(event.target as Node))
      ) {
        setProfileDropdownOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const sidebarItems: SidebarItem[] = [
    { 
      title: "Dashboard", 
      icon: Home,
      href: "/dashboard/affiliate"
    },
    { 
      title: "Membership", 
      icon: Award,
      href: "/dashboard/affiliate/membership"
    },
    { 
      title: "Contests", 
      icon: Award,
      submenu: [
        { title: "Running", href: "/dashboard/affiliate/contests/running" },
        { title: "Ended", href: "/dashboard/affiliate/contests/ended" }
      ]
    },
    { title: "Leaderboard", icon: BarChart3, href: "/dashboard/affiliate/leaderboard" },
    { 
      title: "Activity", 
      icon: Activity,
      submenu: [
        { title: "Sales", href: "/dashboard/affiliate/activity/sales" },
        { title: "Transactions", href: "/dashboard/affiliate/activity/transactions" }
      ]
    },
    { 
      title: "Withdrawals", 
      icon: CreditCard,
      submenu: [
        { title: "Withdraw Now", href: "/dashboard/affiliate/withdrawals" },
        { title: "Withdrawal History", href: "/dashboard/affiliate/withdrawals/history" },
        { title: "Default Withdrawal", href: "/dashboard/affiliate/withdrawals/default" }
      ]
    },
    { title: "Tutorials", icon: BookOpen, href: "/dashboard/affiliate/tutorials" },
    { title: "Log out", icon: LogOut, href: "/login" }
  ]

  const toggleMenu = (menuTitle: string) => {
    setExpandedMenus(prev => 
      prev.includes(menuTitle) 
        ? prev.filter(item => item !== menuTitle)
        : [...prev, menuTitle]
    )
  }

  const isActiveRoute = (href: string) => {
    return pathname === href
  }

  const isParentActive = (item: SidebarItem) => {
    if (item.href && pathname === item.href) return true
    if (item.submenu) {
      return item.submenu.some(subItem => pathname === subItem.href)
    }
    return false
  }

  const handleLogout = () => {
    // Add logout logic here
    router.push('/login')
  }

  const profileMenuItems = [
    { title: "Profile Settings", icon: User, href: "/dashboard/affiliate/profile" },
    { title: "Change Password", icon: Settings, href: "/dashboard/affiliate/change-password" },
    { title: "Help & Support", icon: HelpCircle, href: "/dashboard/affiliate/help" },
    { title: "Log out", icon: LogOut, action: handleLogout }
  ]

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0`}>
        <div className="flex items-center justify-between h-16 px-6 border-b">
          <div className="flex items-center">
            <Image
              src="/digiafriqlogo.png"
              alt="DigiAfriq"
              width={160}
              height={40}
              className="h-10 w-auto"
            />
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-md"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="mt-6 px-3 pb-6 h-[calc(100vh-4rem)]">
          {sidebarItems.map((item, index) => (
            <div key={index} className="mb-2">
              <div
                className={`flex items-center px-3 py-3 rounded-lg cursor-pointer transition-all duration-200 ${isParentActive(item) ? 'bg-orange-500 text-white shadow-sm' : 'text-gray-700 hover:bg-gray-100'}`}
                onClick={() => {
                  if (item.submenu) {
                    toggleMenu(item.title)
                  } else if (item.href) {
                    if (item.title === 'Log out') {
                      handleLogout()
                    } else {
                      router.push(item.href)
                      setSidebarOpen(false) // Close sidebar on mobile after navigation
                    }
                  }
                }}
              >
                <item.icon className="w-5 h-5 mr-3" />
                <span className="text-sm font-medium flex-1">{item.title}</span>
                {item.submenu && (
                  expandedMenus.includes(item.title) ?
                    <ChevronDown className="w-4 h-4" /> :
                    <ChevronRight className="w-4 h-4" />
                )}
              </div>

              {item.submenu && expandedMenus.includes(item.title) && (
                <div className="ml-8 mt-2 space-y-1">
                  {item.submenu.map((subItem, subIndex) => (
                    <Link
                      key={subIndex}
                      href={subItem.href}
                      className={`block px-3 py-2 text-sm rounded-lg transition-colors duration-200 ${isActiveRoute(subItem.href) ? 'bg-orange-50 text-orange-600 font-medium' : 'text-gray-600 hover:text-orange-600 hover:bg-gray-50'}`}
                      onClick={() => setSidebarOpen(false)}
                    >
                      {subItem.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>

      {/* Main Content - Mobile first responsive */}
      <div className={`flex-1 flex flex-col min-h-screen ${sidebarOpen ? 'lg:ml-64' : ''}`}>
        {/* Header - Mobile optimized height */}
        <header className="bg-white shadow-sm border-b h-16 lg:h-16 flex items-center justify-between px-4 lg:px-6 flex-shrink-0">
          <div className="flex items-center justify-between w-full lg:min-w-0 lg:flex-1 py-2 lg:py-0">
            <div className="flex items-center min-w-0">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 hover:bg-gray-100 rounded-md flex-shrink-0"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>

            {/* Mobile: Optimized compact layout */}
            <div className="lg:hidden flex items-center justify-end w-full gap-2">
              <select className="bg-gray-50 border border-gray-200 rounded-md px-2 py-1 text-xs min-w-[60px]">
                <option value="USD">USD</option>
                <option value="GHS">GHS</option>
                <option value="NGN">NGN</option>
                <option value="XAF">XAF</option>
              </select>

              <Button variant="ghost" size="sm" className="p-1.5 hover:bg-gray-100">
                <Bell className="w-4 h-4" />
                <span className="sr-only">Notifications</span>
              </Button>

              <div className="relative" ref={mobileDropdownRef}>
                <div 
                  className="flex items-center space-x-1.5 min-w-0 flex-1 justify-end cursor-pointer"
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                >
                  <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xs font-medium">R</span>
                  </div>
                  <span className="text-xs font-medium truncate max-w-[65px]">Riches</span>
                  <ChevronDown className="w-3 h-3 text-gray-400 flex-shrink-0" />
                </div>

                {/* Mobile Profile Dropdown */}
                {profileDropdownOpen && (
                  <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-50">
                    <div className="py-1">
                      <Link
                        href="/dashboard/affiliate/profile"
                        className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setProfileDropdownOpen(false)}
                      >
                        <User className="w-4 h-4 mr-3" />
                        Profile
                      </Link>
                      <Link
                        href="/dashboard/affiliate/change-password"
                        className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setProfileDropdownOpen(false)}
                      >
                        <Settings className="w-4 h-4 mr-3" />
                        Password
                      </Link>
                      <button
                        onClick={() => {
                          setProfileDropdownOpen(false)
                          handleLogout()
                        }}
                        className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        <LogOut className="w-4 h-4 mr-3" />
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Desktop: Horizontal layout */}
          <div className="hidden lg:flex items-center justify-end space-x-4 w-full">
            <select className="bg-gray-50 border border-gray-200 rounded-md px-3 py-2 text-sm min-w-[80px]">
              <option value="USD">USD</option>
              <option value="GHS">GHS</option>
              <option value="NGN">NGN</option>
              <option value="XAF">XAF</option>
            </select>

            <Button variant="ghost" size="sm">
              <Bell className="w-5 h-5" />
            </Button>

            <div className="relative" ref={desktopDropdownRef}>
              <div 
                className="flex items-center space-x-2 cursor-pointer"
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
              >
                <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-medium">R</span>
                </div>
                <span className="text-sm font-medium">RichesAduseiEOSV</span>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </div>

              {/* Desktop Profile Dropdown */}
              {profileDropdownOpen && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-50">
                  <div className="py-1">
                    <Link
                      href="/dashboard/affiliate/profile"
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setProfileDropdownOpen(false)}
                    >
                      <User className="w-4 h-4 mr-3" />
                      Profile
                    </Link>
                    <Link
                      href="/dashboard/affiliate/change-password"
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setProfileDropdownOpen(false)}
                    >
                      <Settings className="w-4 h-4 mr-3" />
                      Password
                    </Link>
                    <button
                      onClick={() => {
                        setProfileDropdownOpen(false)
                        handleLogout()
                      }}
                      className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      <LogOut className="w-4 h-4 mr-3" />
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content - Mobile optimized */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6 min-h-0">
          {children}
        </main>
      </div>

      {/* Mobile Sidebar Overlay - Show page content behind */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-transparent backdrop-blur-[2px] z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  )
}

export default AffiliateDashboardLayout
