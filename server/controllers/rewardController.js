const User = require('../models/User');
const Contribution = require('../models/Contribution');
const { calculateTier, checkBadges, getNextTierProgress, BADGES, TIERS } = require('../utils/rewardCalculator');
const { calculateImpact } = require('../utils/impactCalculator');

// @desc    Get reward summary for current user
// @route   GET /api/rewards/summary
// @access  Private
const getRewardSummary = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    const impact = calculateImpact(user.totalPlasticKg);
    const tierProgress = getNextTierProgress(user.totalPoints);

    // Get all badge details with earned status
    const allBadges = Object.values(BADGES).map(badge => ({
      ...badge,
      condition: undefined, // Remove function from response
      earned: user.badges.includes(badge.id)
    }));

    // Get monthly contribution stats
    const monthlyStats = await Contribution.aggregate([
      { $match: { user: user._id, status: 'approved' } },
      {
        $group: {
          _id: {
            year: { $year: '$date' },
            month: { $month: '$date' }
          },
          totalWeight: { $sum: '$weightKg' },
          totalPoints: { $sum: '$pointsEarned' },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': -1, '_id.month': -1 } },
      { $limit: 12 }
    ]);

    // Get plastic type breakdown
    const typeBreakdown = await Contribution.aggregate([
      { $match: { user: user._id, status: 'approved' } },
      {
        $group: {
          _id: '$plasticType',
          totalWeight: { $sum: '$weightKg' },
          count: { $sum: 1 }
        }
      },
      { $sort: { totalWeight: -1 } }
    ]);

    res.status(200).json({
      success: true,
      summary: {
        totalPoints: user.totalPoints,
        tier: user.tier,
        tierInfo: TIERS[user.tier],
        tierProgress,
        totalPlasticKg: user.totalPlasticKg,
        streakDays: user.streakDays,
        badges: allBadges,
        impact,
        monthlyStats,
        typeBreakdown
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get leaderboard
// @route   GET /api/rewards/leaderboard
// @access  Public
const getLeaderboard = async (req, res, next) => {
  try {
    const { limit = 20 } = req.query;

    const leaderboard = await User.find({ role: 'user', totalPlasticKg: { $gt: 0 } })
      .select('name avatar totalPoints tier totalPlasticKg badges')
      .sort({ totalPoints: -1 })
      .limit(parseInt(limit));

    const ranked = leaderboard.map((user, index) => ({
      rank: index + 1,
      id: user._id,
      name: user.name,
      avatar: user.avatar,
      totalPoints: user.totalPoints,
      tier: user.tier,
      totalPlasticKg: user.totalPlasticKg,
      badgeCount: user.badges.length
    }));

    res.status(200).json({
      success: true,
      leaderboard: ranked
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getRewardSummary, getLeaderboard };
