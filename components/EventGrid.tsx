'use client'

import { useEffect, useState } from 'react'
import { useUser } from '@clerk/nextjs'
import { supabase, Event } from '@/lib/supabase'
import { canAccessEvent } from '@/lib/utils'
import EventCard from './EventCard'
import LoadingSpinner from './LoadingSpinner'
import TierUpgrade from './TierUpgrade'

export default function EventGrid() {
  const { user, isLoaded } = useUser()
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [currentTier, setCurrentTier] = useState<string>('free')

  
  useEffect(() => {
    if (user) {
      const tier = (user.unsafeMetadata?.tier as string) || 
                   (user.publicMetadata?.tier as string) || 
                   'free'
      setCurrentTier(tier)
    }
  }, [user])

  useEffect(() => {
    fetchEvents()
  }, [])

  const fetchEvents = async () => {
    try {
      const { data, error } = await supabase
        .from('events')
        .select('*')
        .order('event_date', { ascending: true })

      if (error) throw error
      setEvents(data || [])
    } catch (err) {
      setError('Failed to fetch events')
      console.error('Error fetching events:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleTierUpdate = (newTier: string) => {
    setCurrentTier(newTier)
  }

  if (!isLoaded || loading) {
    return <LoadingSpinner />
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 text-lg">{error}</p>
        <button 
          onClick={fetchEvents}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          Try Again
        </button>
      </div>
    )
  }

  const accessibleEvents = events.filter(event => canAccessEvent(currentTier, event.tier))
  const restrictedEvents = events.filter(event => !canAccessEvent(currentTier, event.tier))

  return (
    <div className="space-y-8">
      <TierUpgrade onTierUpdate={handleTierUpdate} />
      
      {accessibleEvents.length > 0 && (
        <div>
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">
            Available Events ({accessibleEvents.length})
          </h2>
          {/* Better responsive grid for larger screens */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {accessibleEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                userTier={currentTier}
                isAccessible={true}
              />
            ))}
          </div>
        </div>
      )}

      {restrictedEvents.length > 0 && (
        <div>
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">
            Upgrade to Access ({restrictedEvents.length})
          </h2>
          {/* Better responsive grid for larger screens */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {restrictedEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                userTier={currentTier}
                isAccessible={false}
              />
            ))}
          </div>
        </div>
      )}

      {events.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">No events available at the moment.</p>
        </div>
      )}
    </div>
  )
}
