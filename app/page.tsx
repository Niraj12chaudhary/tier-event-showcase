import { SignedIn, SignedOut, UserButton } from '@clerk/nextjs'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-900">
                Tier Event Showcase
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <SignedIn>
                <Link 
                  href="/events"
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  View Events
                </Link>
                <UserButton />
              </SignedIn>
              <SignedOut>
                <Link 
                  href="/sign-in"
                  className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                >
                  Sign In
                </Link>
              </SignedOut>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 sm:text-6xl">
            Welcome to Tier Events
          </h1>
          <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto">
            Discover exclusive events based on your membership tier. 
            From free community events to platinum premium experiences.
          </p>
          
          <SignedOut>
            <div className="mt-8 space-x-4">
              <Link 
                href="/sign-up"
                className="bg-blue-600 text-white px-8 py-3 rounded-md text-lg font-medium hover:bg-blue-700"
              >
                Get Started
              </Link>
              <Link 
                href="/sign-in"
                className="bg-white text-blue-600 px-8 py-3 rounded-md text-lg font-medium border border-blue-600 hover:bg-blue-50"
              >
                Sign In
              </Link>
            </div>
          </SignedOut>

          <SignedIn>
            <div className="mt-8">
              <Link 
                href="/events"
                className="bg-blue-600 text-white px-8 py-3 rounded-md text-lg font-medium hover:bg-blue-700"
              >
                View Your Events
              </Link>
            </div>
          </SignedIn>
        </div>
      </main>
    </div>
  )
}
