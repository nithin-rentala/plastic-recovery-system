const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const User = require('../models/User');
const Contribution = require('../models/Contribution');
const Notification = require('../models/Notification');
const { calculatePoints, calculateTier, checkBadges } = require('./rewardCalculator');

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB for seeding');

    // Clear existing data
    await User.deleteMany({});
    await Contribution.deleteMany({});
    await Notification.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // ── Create Users ──────────────────────────────────
    const users = await User.create([
      {
        name: 'Admin User',
        email: 'admin@ecotrade.com',
        password: 'admin123',
        role: 'admin',
        totalPoints: 0,
        tier: 'Bronze',
        totalPlasticKg: 0
      },
      {
        name: 'Priya Sharma',
        email: 'priya@example.com',
        password: 'password123',
        role: 'user',
        totalPoints: 2450,
        tier: 'Gold',
        totalPlasticKg: 215.5,
        badges: ['first_contribution', 'ten_kg_club', 'fifty_kg_hero', 'century_collector', 'silver_achiever', 'gold_champion'],
        streakDays: 12
      },
      {
        name: 'Rahul Patel',
        email: 'rahul@example.com',
        password: 'password123',
        role: 'user',
        totalPoints: 780,
        tier: 'Silver',
        totalPlasticKg: 72.3,
        badges: ['first_contribution', 'ten_kg_club', 'fifty_kg_hero', 'silver_achiever'],
        streakDays: 5
      },
      {
        name: 'Ananya Gupta',
        email: 'ananya@example.com',
        password: 'password123',
        role: 'user',
        totalPoints: 4200,
        tier: 'Platinum',
        totalPlasticKg: 380.0,
        badges: ['first_contribution', 'ten_kg_club', 'fifty_kg_hero', 'century_collector', 'silver_achiever', 'gold_champion', 'platinum_legend', 'streak_master'],
        streakDays: 25
      },
      {
        name: 'Vikram Singh',
        email: 'vikram@example.com',
        password: 'password123',
        role: 'user',
        totalPoints: 320,
        tier: 'Bronze',
        totalPlasticKg: 28.5,
        badges: ['first_contribution', 'ten_kg_club'],
        streakDays: 2
      }
    ]);

    console.log(`👥 Created ${users.length} users`);

    // ── Create Contributions ──────────────────────────
    const plasticTypes = ['PET', 'HDPE', 'PVC', 'LDPE', 'PP', 'PS', 'Other'];
    const locations = [
      'Mumbai, Maharashtra', 'Delhi, NCR', 'Bangalore, Karnataka',
      'Chennai, Tamil Nadu', 'Hyderabad, Telangana', 'Pune, Maharashtra',
      'Kolkata, West Bengal', 'Ahmedabad, Gujarat'
    ];

    const contributions = [];
    const userIds = users.filter(u => u.role === 'user');

    // Generate contributions for the last 6 months
    for (let i = 0; i < 60; i++) {
      const user = userIds[Math.floor(Math.random() * userIds.length)];
      const plasticType = plasticTypes[Math.floor(Math.random() * plasticTypes.length)];
      const weightKg = Math.round((Math.random() * 15 + 0.5) * 10) / 10;
      const daysAgo = Math.floor(Math.random() * 180);
      const date = new Date();
      date.setDate(date.getDate() - daysAgo);

      const status = i < 5 ? 'pending' : (Math.random() > 0.1 ? 'approved' : 'rejected');
      const points = status === 'approved' ? calculatePoints(weightKg, plasticType) : 0;

      contributions.push({
        user: user._id,
        weightKg,
        plasticType,
        date,
        location: locations[Math.floor(Math.random() * locations.length)],
        description: `Collected ${plasticType} plastic from local area`,
        status,
        pointsEarned: points,
        verifiedBy: status !== 'pending' ? users[0]._id : null
      });
    }

    await Contribution.create(contributions);
    console.log(`📦 Created ${contributions.length} contributions`);

    // ── Create Sample Notifications ───────────────────
    const notifications = [];
    for (const user of userIds) {
      notifications.push(
        {
          user: user._id,
          title: 'Welcome to EcoTrade! 🌍',
          message: 'Start contributing plastic waste and earn rewards for helping the environment.',
          type: 'system',
          read: true
        },
        {
          user: user._id,
          title: 'Contribution Approved! 🎉',
          message: 'Your recent plastic contribution has been verified and points awarded.',
          type: 'reward',
          read: false
        }
      );
    }

    await Notification.create(notifications);
    console.log(`🔔 Created ${notifications.length} notifications`);

    console.log('\n✅ Database seeded successfully!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('📧 Admin Login: admin@ecotrade.com / admin123');
    console.log('📧 User Login:  priya@example.com / password123');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

seedData();
