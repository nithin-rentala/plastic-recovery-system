const User = require('../models/User');
const Contribution = require('../models/Contribution');
const Notification = require('../models/Notification');
const { calculatePoints, calculateTier, checkBadges } = require('../utils/rewardCalculator');

// @desc    Get all users (admin)
// @route   GET /api/admin/users
// @access  Admin
const getUsers = async (req, res, next) => {
  try {
    const { role, tier, search, page = 1, limit = 20 } = req.query;
    const query = {};

    if (role) query.role = role;
    if (tier) query.tier = tier;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const users = await User.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await User.countDocuments(query);

    res.status(200).json({
      success: true,
      count: users.length,
      total,
      totalPages: Math.ceil(total / parseInt(limit)),
      page: parseInt(page),
      users
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update user role (admin)
// @route   PATCH /api/admin/users/:id
// @access  Admin
const updateUser = async (req, res, next) => {
  try {
    const { role } = req.body;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true, runValidators: true }
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.status(200).json({
      success: true,
      message: `User role updated to ${role}`,
      user
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete user (admin)
// @route   DELETE /api/admin/users/:id
// @access  Admin
const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Don't allow deleting yourself
    if (user._id.toString() === req.user.id) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete your own account'
      });
    }

    // Delete user's contributions and notifications
    await Contribution.deleteMany({ user: user._id });
    await Notification.deleteMany({ user: user._id });
    await user.deleteOne();

    res.status(200).json({
      success: true,
      message: 'User and associated data deleted'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all contributions (admin)
// @route   GET /api/admin/contributions
// @access  Admin
const getAllContributions = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const query = {};

    if (status) query.status = status;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const contributions = await Contribution.find(query)
      .populate('user', 'name email avatar')
      .populate('verifiedBy', 'name')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Contribution.countDocuments(query);

    res.status(200).json({
      success: true,
      count: contributions.length,
      total,
      totalPages: Math.ceil(total / parseInt(limit)),
      page: parseInt(page),
      contributions
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Approve or reject contribution (admin)
// @route   PATCH /api/admin/contributions/:id
// @access  Admin
const updateContribution = async (req, res, next) => {
  try {
    const { status, rejectionReason } = req.body;

    if (!['approved', 'rejected'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Status must be approved or rejected'
      });
    }

    const contribution = await Contribution.findById(req.params.id);

    if (!contribution) {
      return res.status(404).json({
        success: false,
        message: 'Contribution not found'
      });
    }

    if (contribution.status !== 'pending') {
      return res.status(400).json({
        success: false,
        message: 'This contribution has already been processed'
      });
    }

    contribution.status = status;
    contribution.verifiedBy = req.user.id;

    if (status === 'approved') {
      // Calculate and assign points
      const points = calculatePoints(contribution.weightKg, contribution.plasticType);
      contribution.pointsEarned = points;

      // Update user stats
      const user = await User.findById(contribution.user);
      user.totalPoints += points;
      user.totalPlasticKg += contribution.weightKg;

      // Update streak
      const now = new Date();
      const lastDate = user.lastContributionDate;
      if (lastDate) {
        const diffDays = Math.floor((now - lastDate) / (1000 * 60 * 60 * 24));
        if (diffDays <= 1) {
          user.streakDays += 1;
        } else {
          user.streakDays = 1;
        }
      } else {
        user.streakDays = 1;
      }
      user.lastContributionDate = now;

      // Calculate new tier
      const newTier = calculateTier(user.totalPoints);
      const tierChanged = user.tier !== newTier;
      user.tier = newTier;

      // Check for new badges
      const newBadges = checkBadges(user);
      if (newBadges.length > 0) {
        user.badges.push(...newBadges);
      }

      await user.save();

      // Create notification for approval
      await Notification.create({
        user: contribution.user,
        title: 'Contribution Approved! 🎉',
        message: `Your ${contribution.weightKg}kg ${contribution.plasticType} contribution earned you ${points} points!`,
        type: 'reward'
      });

      // Tier upgrade notification
      if (tierChanged) {
        await Notification.create({
          user: contribution.user,
          title: `Tier Upgrade: ${newTier}! 🏆`,
          message: `Congratulations! You've reached ${newTier} tier!`,
          type: 'tier'
        });
      }

      // Badge notifications
      for (const badgeId of newBadges) {
        await Notification.create({
          user: contribution.user,
          title: 'New Badge Earned! 🏅',
          message: `You've earned the "${badgeId.replace(/_/g, ' ')}" badge!`,
          type: 'badge'
        });
      }

    } else {
      // Rejected
      contribution.rejectionReason = rejectionReason || 'Did not meet verification criteria';

      await Notification.create({
        user: contribution.user,
        title: 'Contribution Rejected',
        message: `Your ${contribution.weightKg}kg ${contribution.plasticType} contribution was rejected. Reason: ${contribution.rejectionReason}`,
        type: 'contribution'
      });
    }

    await contribution.save();

    res.status(200).json({
      success: true,
      message: `Contribution ${status} successfully`,
      contribution
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get analytics overview (admin)
// @route   GET /api/admin/analytics
// @access  Admin
const getAnalytics = async (req, res, next) => {
  try {
    // Totals
    const totalUsers = await User.countDocuments({ role: 'user' });
    const totalContributions = await Contribution.countDocuments();
    const pendingContributions = await Contribution.countDocuments({ status: 'pending' });

    // Total plastic stats
    const plasticStats = await Contribution.aggregate([
      { $match: { status: 'approved' } },
      {
        $group: {
          _id: null,
          totalPlasticKg: { $sum: '$weightKg' },
          totalPoints: { $sum: '$pointsEarned' },
          avgWeight: { $avg: '$weightKg' }
        }
      }
    ]);

    // Tier distribution
    const tierDistribution = await User.aggregate([
      { $match: { role: 'user' } },
      { $group: { _id: '$tier', count: { $sum: 1 } } }
    ]);

    // Monthly growth (last 12 months)
    const monthlyGrowth = await Contribution.aggregate([
      { $match: { status: 'approved' } },
      {
        $group: {
          _id: {
            year: { $year: '$date' },
            month: { $month: '$date' }
          },
          totalWeight: { $sum: '$weightKg' },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': -1, '_id.month': -1 } },
      { $limit: 12 }
    ]);

    // Plastic type distribution
    const typeDistribution = await Contribution.aggregate([
      { $match: { status: 'approved' } },
      {
        $group: {
          _id: '$plasticType',
          totalWeight: { $sum: '$weightKg' },
          count: { $sum: 1 }
        }
      },
      { $sort: { totalWeight: -1 } }
    ]);

    // Recent users
    const recentUsers = await User.find({ role: 'user' })
      .select('name email tier totalPoints createdAt')
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      success: true,
      analytics: {
        totalUsers,
        totalContributions,
        pendingContributions,
        totalPlasticKg: plasticStats[0]?.totalPlasticKg || 0,
        totalPointsAwarded: plasticStats[0]?.totalPoints || 0,
        avgContributionWeight: Math.round((plasticStats[0]?.avgWeight || 0) * 100) / 100,
        tierDistribution,
        monthlyGrowth: monthlyGrowth.reverse(),
        typeDistribution,
        recentUsers
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getUsers,
  updateUser,
  deleteUser,
  getAllContributions,
  updateContribution,
  getAnalytics
};
