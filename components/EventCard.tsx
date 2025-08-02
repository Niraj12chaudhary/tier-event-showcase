import Image from 'next/image'
import TierBadge from './TierBadge'
import { Event } from '@/lib/supabase'

interface EventCardProps {
  event: Event
  userTier: string
  isAccessible: boolean
}

export default function EventCard({ event, userTier, isAccessible }: EventCardProps) {
  const eventDate = new Date(event.event_date)
  const formattedDate = eventDate.toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
  const formattedTime = eventDate.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  })

  return (
    <div className={`
      group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl 
      transition-all duration-500 hover:-translate-y-2 overflow-hidden 
      border border-gray-100 hover:border-blue-200
      ${!isAccessible ? 'opacity-75' : ''}
      h-full flex flex-col backdrop-blur-sm
    `}>
      {/* Image Section with Gradient Overlay */}
      <div className="relative h-48 lg:h-56 overflow-hidden">
        <Image
          src={event.image_url || '/placeholder-event.jpg'}
          alt={event.title}
          width={400}
          height={224}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        {/* Tier Badge */}
        <div className="absolute top-4 right-4 z-10">
          <TierBadge tier={event.tier} className="shadow-2xl backdrop-blur-sm" />
        </div>

        {/* Lock Overlay for Restricted Events */}
        {!isAccessible && (
          <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/60 to-black/70 flex items-center justify-center backdrop-blur-[2px]">
            <div className="text-white text-center p-6 transform transition-all duration-300 group-hover:scale-105">
              <div className="w-16 h-16 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <div className="text-3xl">🔒</div>
              </div>
              <p className="font-bold text-xl mb-3 tracking-wide">Premium Access</p>
              <p className="text-sm text-white/90 mb-4">
                Upgrade to <span className="capitalize font-bold text-yellow-300">{event.tier}</span> tier
              </p>
              <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-white/50 to-transparent mx-auto"></div>
            </div>
          </div>
        )}
      </div>
      
      {/* Content Section */}
      <div className="p-6 lg:p-8 flex flex-col flex-grow">
        <div className="flex-grow">
          <h3 className="text-xl lg:text-2xl font-bold text-gray-900 leading-tight group-hover:text-blue-600 transition-colors mb-4 line-clamp-2">
            {event.title}
          </h3>
          
          <p className="text-gray-600 text-sm lg:text-base leading-relaxed mb-6 line-clamp-3">
            {event.description}
          </p>
          
          {/* Enhanced Date and Time Section */}
          <div className="bg-gray-50 rounded-xl p-4 mb-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-2 lg:space-y-0">
              <div className="flex items-center space-x-3 text-sm font-medium text-gray-700">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span className="text-blue-600">📅</span>
                </div>
                <span>{formattedDate}</span>
              </div>
              <div className="flex items-center space-x-3 text-sm font-medium text-gray-700">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                  <span className="text-purple-600">🕒</span>
                </div>
                <span>{formattedTime}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Action Button */}
        {isAccessible ? (
          <button className="w-full bg-gradient-to-r from-blue-600 via-blue-700 to-purple-600 text-white py-4 px-6 rounded-xl font-bold text-lg hover:from-blue-700 hover:via-purple-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl mt-auto group relative overflow-hidden">
            <span className="relative z-10 flex items-center justify-center space-x-2">
              <span>🎫</span>
              <span>Join Event</span>
              <span className="transform group-hover:translate-x-1 transition-transform duration-200">→</span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
          </button>
        ) : (
          <button className="w-full bg-gradient-to-r from-gray-300 to-gray-400 text-gray-600 py-4 px-6 rounded-xl font-bold text-lg cursor-not-allowed mt-auto opacity-75">
            <span className="flex items-center justify-center space-x-2">
              <span>🔒</span>
              <span>Upgrade Required</span>
            </span>
          </button>
        )}
      </div>
    </div>
  )
}
