const express = require('express');
const router = express.Router();
const {
  getUsers,
  updateUser,
  deleteUser,
  getAllContributions,
  updateContribution,
  getAnalytics
} = require('../controllers/adminController');
const { protect } = require('../middleware/auth');
const { admin } = require('../middleware/admin');

// All admin routes require auth + admin role
router.use(protect, admin);

router.get('/analytics', getAnalytics);

router.route('/users')
  .get(getUsers);

router.route('/users/:id')
  .patch(updateUser)
  .delete(deleteUser);

router.route('/contributions')
  .get(getAllContributions);

router.route('/contributions/:id')
  .patch(updateContribution);

module.exports = router;
