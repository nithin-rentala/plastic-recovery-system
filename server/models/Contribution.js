const mongoose = require('mongoose');

const contributionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  weightKg: {
    type: Number,
    required: [true, 'Please provide weight in kg'],
    min: [0.01, 'Weight must be greater than 0']
  },
  plasticType: {
    type: String,
    required: [true, 'Please specify plastic type'],
    enum: {
      values: ['PET', 'HDPE', 'PVC', 'LDPE', 'PP', 'PS', 'Other'],
      message: '{VALUE} is not a valid plastic type'
    }
  },
  date: {
    type: Date,
    required: [true, 'Please provide the contribution date'],
    default: Date.now
  },
  location: {
    type: String,
    trim: true,
    default: ''
  },
  description: {
    type: String,
    trim: true,
    maxlength: [500, 'Description cannot exceed 500 characters'],
    default: ''
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  pointsEarned: {
    type: Number,
    default: 0
  },
  verifiedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  rejectionReason: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

// Index for efficient queries
contributionSchema.index({ user: 1, date: -1 });
contributionSchema.index({ status: 1 });

module.exports = mongoose.model('Contribution', contributionSchema);
