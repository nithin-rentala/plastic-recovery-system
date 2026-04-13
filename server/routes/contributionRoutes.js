const express = require('express');
const router = express.Router();
const {
  createContribution,
  getContributions,
  getContribution,
  deleteContribution
} = require('../controllers/contributionController');
const { protect } = require('../middleware/auth');
const { validate, contributionSchema } = require('../middleware/validate');

router.route('/')
  .post(protect, validate(contributionSchema), createContribution)
  .get(protect, getContributions);

router.route('/:id')
  .get(protect, getContribution)
  .delete(protect, deleteContribution);

module.exports = router;
