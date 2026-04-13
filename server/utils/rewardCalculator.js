// ── Point Multipliers by Plastic Type ──────────────────
// Higher value = harder to recycle = more reward
const POINT_MULTIPLIERS = {
  PET: 12,   // Most commonly recycled
  HDPE: 10,  // Common recyclable
  PVC: 8,    // Harder to recycle
  LDPE: 9,   // Moderately recyclable
  PP: 11,    // Growing recycling demand
  PS: 7,     // Difficult to recycle
  Other: 5   // Mixed/unknown
};

// ── Tier Thresholds ────────────────────────────────────
const TIERS = {
  Bronze: { min: 0, max: 499, color: '#CD7F32' },
  Silver: { min: 500, max: 1499, color: '#C0C0C0' },
  Gold: { min: 1500, max: 3999, color: '#FFD700' },
  Platinum: { min: 4000, max: Infinity, color: '#E5E4E2' }
};

// ── Badge Definitions ──────────────────────────────────
const BADGES = {
  FIRST_CONTRIBUTION: {
    id: 'first_contribution',
    name: 'First Step',
    description: 'Made your first plastic contribution',
    icon: '🌱',
    condition: (user) => user.totalPlasticKg > 0
  },
  TEN_KG_CLUB: {
    id: 'ten_kg_club',
    name: '10kg Club',
    description: 'Contributed 10kg of plastic',
    icon: '🏅',
    condition: (user) => user.totalPlasticKg >= 10
  },
  FIFTY_KG_HERO: {
    id: 'fifty_kg_hero',
    name: '50kg Hero',
    description: 'Contributed 50kg of plastic',
    icon: '🦸',
    condition: (user) => user.totalPlasticKg >= 50
  },
  CENTURY_COLLECTOR: {
    id: 'century_collector',
    name: 'Century Collector',
    description: 'Contributed 100kg of plastic',
    icon: '💯',
    condition: (user) => user.totalPlasticKg >= 100
  },
  ECO_WARRIOR: {
    id: 'eco_warrior',
    name: 'Eco Warrior',
    description: 'Contributed 500kg of plastic',
    icon: '⚔️',
    condition: (user) => user.totalPlasticKg >= 500
  },
  STREAK_MASTER: {
    id: 'streak_master',
    name: 'Streak Master',
    description: 'Contributed 7 days in a row',
    icon: '🔥',
    condition: (user) => user.streakDays >= 7
  },
  SILVER_ACHIEVER: {
    id: 'silver_achiever',
    name: 'Silver Achiever',
    description: 'Reached Silver tier',
    icon: '🥈',
    condition: (user) => user.totalPoints >= 500
  },
  GOLD_CHAMPION: {
    id: 'gold_champion',
    name: 'Gold Champion',
    description: 'Reached Gold tier',
    icon: '🥇',
    condition: (user) => user.totalPoints >= 1500
  },
  PLATINUM_LEGEND: {
    id: 'platinum_legend',
    name: 'Platinum Legend',
    description: 'Reached Platinum tier',
    icon: '👑',
    condition: (user) => user.totalPoints >= 4000
  }
};

/**
 * Calculate points for a contribution
 * @param {number} weightKg - Weight of plastic in kg
 * @param {string} plasticType - Type of plastic
 * @returns {number} Points earned
 */
const calculatePoints = (weightKg, plasticType) => {
  const multiplier = POINT_MULTIPLIERS[plasticType] || POINT_MULTIPLIERS.Other;
  return Math.round(weightKg * multiplier);
};

/**
 * Determine tier based on total points
 * @param {number} totalPoints
 * @returns {string} Tier name
 */
const calculateTier = (totalPoints) => {
  if (totalPoints >= 4000) return 'Platinum';
  if (totalPoints >= 1500) return 'Gold';
  if (totalPoints >= 500) return 'Silver';
  return 'Bronze';
};

/**
 * Check and award new badges to a user
 * @param {Object} user - User document
 * @returns {Array} Newly earned badge IDs
 */
const checkBadges = (user) => {
  const newBadges = [];

  Object.values(BADGES).forEach(badge => {
    if (!user.badges.includes(badge.id) && badge.condition(user)) {
      newBadges.push(badge.id);
    }
  });

  return newBadges;
};

/**
 * Get points needed for next tier
 * @param {number} totalPoints
 * @returns {Object} { nextTier, pointsNeeded, progress }
 */
const getNextTierProgress = (totalPoints) => {
  const currentTier = calculateTier(totalPoints);

  if (currentTier === 'Platinum') {
    return { nextTier: null, pointsNeeded: 0, progress: 100 };
  }

  const tierOrder = ['Bronze', 'Silver', 'Gold', 'Platinum'];
  const currentIndex = tierOrder.indexOf(currentTier);
  const nextTier = tierOrder[currentIndex + 1];
  const nextThreshold = TIERS[nextTier].min;
  const currentThreshold = TIERS[currentTier].min;
  const pointsNeeded = nextThreshold - totalPoints;
  const progress = Math.round(((totalPoints - currentThreshold) / (nextThreshold - currentThreshold)) * 100);

  return { nextTier, pointsNeeded, progress };
};

module.exports = {
  POINT_MULTIPLIERS,
  TIERS,
  BADGES,
  calculatePoints,
  calculateTier,
  checkBadges,
  getNextTierProgress
};
