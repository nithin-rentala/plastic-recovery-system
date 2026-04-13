const express = require('express');
const router = express.Router();
const {
  getProfile,
  updateProfile,
  getNotifications,
  markNotificationRead,
  markAllNotificationsRead
} = require('../controllers/userController');
const { protect } = require('../middleware/auth');
const { validate, profileUpdateSchema } = require('../middleware/validate');

router.route('/profile')
  .get(protect, getProfile)
  .put(protect, validate(profileUpdateSchema), updateProfile);

router.route('/notifications')
  .get(protect, getNotifications)
  .patch(protect, markAllNotificationsRead);

router.patch('/notifications/:id', protect, markNotificationRead);

module.exports = router;
