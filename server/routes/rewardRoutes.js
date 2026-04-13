const express = require('express');
const router = express.Router();
const { getRewardSummary, getLeaderboard } = require('../controllers/rewardController');
const { protect } = require('../middleware/auth');

router.get('/summary', protect, getRewardSummary);
router.get('/leaderboard', getLeaderboard);

module.exports = router;
