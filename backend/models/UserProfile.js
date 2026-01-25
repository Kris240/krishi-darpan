const mongoose = require('mongoose');

const userProfileSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      required: true
    },
    address: {
      village: String,
      district: String,
      state: String,
      pincode: String
    }
  },
  preferences: {
    language: {
      type: String,
      default: 'en',
      enum: ['en', 'hi', 'mr', 'gu', 'te', 'kn', 'ta', 'bn', 'or', 'pa']
    },
    units: {
      area: {
        type: String,
        default: 'acre',
        enum: ['acre', 'hectare', 'bigha', 'guntha']
      },
      temperature: {
        type: String,
        default: 'celsius',
        enum: ['celsius', 'fahrenheit']
      }
    },
    notifications: {
      weather: { type: Boolean, default: true },
      market: { type: Boolean, default: true },
      advisory: { type: Boolean, default: true },
      chat: { type: Boolean, default: true }
    }
  },
  hasSHC: {
    type: Boolean,
    default: false
  },
  farmingExperience: {
    type: String,
    enum: ['beginner', 'intermediate', 'experienced', 'expert'],
    default: 'beginner'
  },
  farmSize: {
    value: Number,
    unit: {
      type: String,
      enum: ['acre', 'hectare', 'bigha', 'guntha'],
      default: 'acre'
    }
  },
  primaryCrops: [String],
  avatar: String,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Indexes
userProfileSchema.index({ userId: 1 });
userProfileSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('UserProfile', userProfileSchema);