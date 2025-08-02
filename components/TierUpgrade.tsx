'use client'

import { useUser } from '@clerk/nextjs'
import { useState } from 'react'
import { ChevronUpIcon } from '@heroicons/react/24/outline'

const tiers = [
  { name: 'free', label: 'Free', icon: '🆓', color: 'from-gray-400 to-gray-500', benefits: ['Community events', 'Basic support'] },
  { name: 'silver', label: 'Silver', icon: '🥈', color: 'from-gray-300 to-gray-400', benefits: ['Free + Workshops', 'Email support'] },
  { name: 'gold', label: 'Gold', icon: '🥇', color: 'from-yellow-400 to-yellow-500', benefits: ['Silver + Premium events', 'Priority support'] },
  { name: 'platinum', label: 'Platinum', icon: '💎', color: 'from-purple-500 to-purple-600', benefits: ['Gold + VIP access', 'Personal concierge'] }
]

interface TierUpgradeProps {
  onTierUpdate?: (newTier: string) => void
}

export default function TierUpgrade({ onTierUpdate }: TierUpgradeProps) {
  const { user } = useUser()
  const [isUpdating, setIsUpdating] = useState(false)
  const [currentTier, setCurrentTier] = useState(
    (user?.unsafeMetadata?.tier as string) || 
    (user?.publicMetadata?.tier as string) || 
    'free'
  )

  const handleTierUpgrade = async (newTier: string) => {
    if (!user) return
    
    setIsUpdating(true)
    try {
      await user.update({
        unsafeMetadata: {
          ...user.unsafeMetadata,
          tier: newTier
        }
      })
      
      setCurrentTier(newTier)
      
      if (onTierUpdate) {
        onTierUpdate(newTier)
      }
      
      const toast = document.createElement('div')
      toast.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50'
      toast.textContent = `✅ Upgraded to ${newTier.charAt(0).toUpperCase() + newTier.slice(1)} tier!`
      document.body.appendChild(toast)
      
      setTimeout(() => {
        document.body.removeChild(toast)
      }, 3000)
      
    } catch (error) {
      console.error('Failed to update tier:', error)
    } finally {
      setIsUpdating(false)
    }
  }

  const currentTierIndex = tiers.findIndex(tier => tier.name === currentTier)

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl shadow-xl mb-8 overflow-hidden">
      {/* Desktop Layout */}
      <div className="hidden lg:block">
        <div className="p-8 lg:p-12">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Your Membership Tier
            </h2>
            <div className="flex items-center justify-center space-x-4">
              <span className="text-8xl">{tiers[currentTierIndex]?.icon}</span>
              <div className="text-left">
                <p className="text-gray-600 text-lg">Current Tier</p>
                <p className="text-4xl font-bold text-blue-600 capitalize">{currentTier}</p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-4 gap-6">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={`
                  relative p-6 rounded-xl border-2 transition-all duration-300 h-full
                  ${tier.name === currentTier 
                    ? 'border-blue-500 bg-blue-50 shadow-lg scale-105' 
                    : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md hover:scale-102'}
                `}
              >
                <div className="text-center mb-4">
                  <div className="text-4xl mb-3">{tier.icon}</div>
                  <h3 className="font-bold text-xl">{tier.label}</h3>
                </div>
                
                <ul className="text-sm text-gray-600 mb-6 space-y-2 h-24">
                  {tier.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start">
                      <span className="text-green-500 mr-2 mt-0.5">✓</span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handleTierUpgrade(tier.name)}
                  disabled={isUpdating || tier.name === currentTier}
                  className={`
                    w-full py-3 px-4 rounded-lg font-semibold transition-all duration-300
                    ${tier.name === currentTier
                      ? 'bg-blue-600 text-white cursor-default'
                      : `bg-gradient-to-r ${tier.color} text-white hover:scale-105 shadow-md hover:shadow-lg`
                    }
                    ${isUpdating ? 'opacity-50 cursor-not-allowed' : ''}
                  `}
                >
                  {isUpdating ? (
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                      Updating...
                    </div>
                  ) : tier.name === currentTier ? (
                    'Current Tier'
                  ) : (
                    <>
                      <ChevronUpIcon className="h-4 w-4 inline mr-1" />
                      Upgrade
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile/Tablet Layout */}
      <div className="block lg:hidden p-6">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Your Membership Tier
          </h2>
          <div className="flex items-center justify-center space-x-2">
            <span className="text-6xl">{tiers[currentTierIndex]?.icon}</span>
            <span className="text-2xl font-bold text-blue-600 capitalize">
              {currentTier}
            </span>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`
                relative p-4 rounded-xl border-2 transition-all duration-300
                ${tier.name === currentTier 
                  ? 'border-blue-500 bg-blue-50 shadow-lg scale-105' 
                  : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'}
              `}
            >
              <div className="text-center mb-3">
                <div className="text-3xl mb-2">{tier.icon}</div>
                <h3 className="font-bold text-lg">{tier.label}</h3>
              </div>
              
              <ul className="text-xs text-gray-600 mb-4 space-y-1">
                {tier.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-center">
                    <span className="text-green-500 mr-1">✓</span>
                    {benefit}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleTierUpgrade(tier.name)}
                disabled={isUpdating || tier.name === currentTier}
                className={`
                  w-full py-2 px-4 rounded-lg font-semibold transition-all duration-300 text-sm
                  ${tier.name === currentTier
                    ? 'bg-blue-600 text-white cursor-default'
                    : `bg-gradient-to-r ${tier.color} text-white hover:scale-105 shadow-md hover:shadow-lg`
                  }
                  ${isUpdating ? 'opacity-50 cursor-not-allowed' : ''}
                `}
              >
                {tier.name === currentTier ? 'Current' : 'Upgrade'}
              </button>
            </div>
          ))}
        </div>
      </div>
      
      <div className="bg-white bg-opacity-50 px-8 py-4">
        <p className="text-center text-sm text-gray-600">
          💡 Upgrade your tier to unlock exclusive events and premium features!
        </p>
      </div>
    </div>
  )
}
