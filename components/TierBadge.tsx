import { getTierColor } from '@/lib/utils'

interface TierBadgeProps {
  tier: string
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

export default function TierBadge({ tier, className = '', size = 'md' }: TierBadgeProps) {
  const sizeClasses = {
    sm: 'px-3 py-1 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base'
  }

  const tierData = {
    free: { icon: '🆓', label: 'FREE', gradient: 'from-gray-500 to-gray-700' },
    silver: { icon: '🥈', label: 'SILVER', gradient: 'from-gray-400 to-gray-600' },
    gold: { icon: '🥇', label: 'GOLD', gradient: 'from-yellow-400 to-yellow-600' },
    platinum: { icon: '💎', label: 'PLATINUM', gradient: 'from-purple-500 to-purple-700' }
  }

  const data = tierData[tier as keyof typeof tierData] || tierData.free

  return (
    <div className={`
      inline-flex items-center rounded-full font-bold text-white uppercase tracking-wider
      bg-gradient-to-r ${data.gradient} ${sizeClasses[size]} ${className}
      shadow-2xl border-2 border-white/30 backdrop-blur-sm
      transform transition-all duration-300 hover:scale-110 hover:rotate-3
    `}>
      <span className="mr-2 text-lg">{data.icon}</span>
      <span className="font-black">{data.label}</span>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-full opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
    </div>
  )
}
