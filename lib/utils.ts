export const tierHierarchy: Record<string, number> = {
  free: 0,
  silver: 1,
  gold: 2,
  platinum: 3,
};

export function canAccessEvent(userTier: string, eventTier: string): boolean {
  return tierHierarchy[userTier] >= tierHierarchy[eventTier];
}

export function getTierColor(tier: string): string {
  switch (tier) {
    case "free":
      return "bg-gradient-to-r from-gray-500 to-gray-600";
    case "silver":
      return "bg-gradient-to-r from-gray-300 to-gray-400";
    case "gold":
      return "bg-gradient-to-r from-yellow-400 to-yellow-500";
    case "platinum":
      return "bg-gradient-to-r from-purple-500 to-purple-600";
    default:
      return "bg-gradient-to-r from-gray-500 to-gray-600";
  }
}

export function getTierProgress(currentTier: string): number {
  const progress = {
    free: 25,
    silver: 50,
    gold: 75,
    platinum: 100,
  };
  return progress[currentTier as keyof typeof progress] || 0;
}
