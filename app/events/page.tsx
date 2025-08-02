'use client'

import { useAuth, useUser, UserButton } from '@clerk/nextjs'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import EventGrid from '@/components/EventGrid'
import Link from 'next/link'

export default function EventsPage() {
  const { isLoaded, userId } = useAuth()
  const { user } = useUser()
  const router = useRouter()

  useEffect(() => {
    if (isLoaded && !userId) {
      router.push('/sign-in')
    }
  }, [isLoaded, userId, router])

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!userId) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 lg:h-20">
            <div className="flex items-center">
              <Link href="/" className="text-xl lg:text-2xl font-bold text-gray-900">
                Tier Event Showcase
              </Link>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Desktop user info */}
              <div className="hidden lg:block text-right">
                <p className="text-sm text-gray-600">Welcome back,</p>
                <p className="font-semibold text-gray-900">
                  {user?.firstName || 'User'}
                </p>
              </div>
              
              <UserButton 
                appearance={{
                  elements: {
                    avatarBox: "h-10 w-10 lg:h-12 lg:w-12"
                  }
                }}
              />
            </div>
          </div>
        </div>
      </nav>



<main className="max-w-7xl mx-auto py-6 lg:py-12 px-4 sm:px-6 lg:px-8">
  {/* Enhanced header with stats */}
  <div className="mb-12 lg:mb-16 relative">
    {/* Background decoration */}
    <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-pink-600/10 rounded-3xl transform rotate-1"></div>
    <div className="relative bg-white/80 backdrop-blur-sm rounded-3xl p-8 lg:p-12 shadow-xl border border-gray-100">
      <div className="text-center lg:text-left">
        <h1 className="text-4xl lg:text-6xl font-black text-gray-900 mb-4 lg:mb-6">
          Events <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Dashboard</span>
        </h1>
        <p className="text-xl lg:text-2xl text-gray-600 max-w-4xl mb-8">
          Discover amazing events tailored to your membership tier. 
          <span className="block text-lg text-gray-500 mt-2">
            Unlock premium experiences by upgrading your tier! 🚀
          </span>
        </p>
        
        {/* Quick stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">🎪</div>
            <div className="text-lg font-bold text-gray-900">Community</div>
            <div className="text-sm text-gray-600">Events</div>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">🎯</div>
            <div className="text-lg font-bold text-gray-900">Workshops</div>
            <div className="text-sm text-gray-600">Learning</div>
          </div>
          <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-yellow-600">🏆</div>
            <div className="text-lg font-bold text-gray-900">Premium</div>
            <div className="text-sm text-gray-600">Experiences</div>
          </div>
          <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-pink-600">💎</div>
            <div className="text-lg font-bold text-gray-900">VIP</div>
            <div className="text-sm text-gray-600">Access</div>
          </div>
        </div>
      </div>
    </div>
  </div>
  
  <EventGrid />
</main>

    </div>
  )
}
