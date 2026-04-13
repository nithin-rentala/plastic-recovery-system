const Contribution = require('../models/Contribution');
const User = require('../models/User');
const Notification = require('../models/Notification');
const { calculatePoints, calculateTier, checkBadges } = require('../utils/rewardCalculator');

// @desc    Create new contribution
// @route   POST /api/contributions
// @access  Private
const createContribution = async (req, res, next) => {
  try {
    const { weightKg, plasticType, date, location, description } = req.body;

    const contribution = await Contribution.create({
      user: req.user.id,
      weightKg,
      plasticType,
      date,
      location,
      description
    });

    // Create notification for submission
    await Notification.create({
      user: req.user.id,
      title: 'Contribution Submitted',
      message: `Your ${weightKg}kg ${plasticType} contribution has been submitted for review.`,
      type: 'contribution'
    });

    res.status(201).json({
      success: true,
      message: 'Contribution submitted successfully',
      contribution
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user's contributions
// @route   GET /api/contributions
// @access  Private
const getContributions = async (req, res, next) => {
  try {
    const {
      status,
      plasticType,
      startDate,
      endDate,
      sortBy = 'date',
      order = 'desc',
      page = 1,
      limit = 10
    } = req.query;

    // Build query
    const query = { user: req.user.id };

    if (status) query.status = status;
    if (plasticType) query.plasticType = plasticType;
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const sortOrder = order === 'asc' ? 1 : -1;

    const contributions = await Contribution.find(query)
      .sort({ [sortBy]: sortOrder })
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

// @desc    Get single contribution
// @route   GET /api/contributions/:id
// @access  Private
const getContribution = async (req, res, next) => {
  try {
    const contribution = await Contribution.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!contribution) {
      return res.status(404).json({
        success: false,
        message: 'Contribution not found'
      });
    }

    res.status(200).json({ success: true, contribution });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete own pending contribution
// @route   DELETE /api/contributions/:id
// @access  Private
const deleteContribution = async (req, res, next) => {
  try {
    const contribution = await Contribution.findOne({
      _id: req.params.id,
      user: req.user.id,
      status: 'pending'
    });

    if (!contribution) {
      return res.status(404).json({
        success: false,
        message: 'Pending contribution not found or already processed'
      });
    }

    await contribution.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Contribution deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createContribution,
  getContributions,
  getContribution,
  deleteContribution
};
