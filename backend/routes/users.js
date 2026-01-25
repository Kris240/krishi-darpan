const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const User = require('../models/User');
const UserProfile = require('../models/UserProfile');

const router = express.Router();

// GET /api/users/profile
router.get('/profile', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    const userProfile = await UserProfile.findOne({ userId: req.userId });

    res.json({
      success: true,
      data: {
        user: user.toJSON(),
        profile: userProfile
      }
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch profile'
    });
  }
});

// PUT /api/users/profile
router.put('/profile', authenticateToken, async (req, res) => {
  try {
    const { name, email, location, preferences, farmingExperience, farmSize, primaryCrops } = req.body;

    // Update user basic info
    const user = await User.findByIdAndUpdate(
      req.userId,
      { 
        ...(name && { name }),
        ...(email && { email }),
        updatedAt: new Date()
      },
      { new: true, runValidators: true }
    );

    // Update or create user profile
    let userProfile = await UserProfile.findOne({ userId: req.userId });
    
    if (!userProfile) {
      userProfile = new UserProfile({ userId: req.userId });
    }

    // Update profile fields
    if (location) userProfile.location = location;
    if (preferences) userProfile.preferences = { ...userProfile.preferences, ...preferences };
    if (farmingExperience) userProfile.farmingExperience = farmingExperience;
    if (farmSize) userProfile.farmSize = farmSize;
    if (primaryCrops) userProfile.primaryCrops = primaryCrops;

    await userProfile.save();

    res.json({
      success: true,
      message: 'Profile updated successfully',
      data: {
        user: user.toJSON(),
        profile: userProfile
      }
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update profile'
    });
  }
});

module.exports = router;