const mongoose = require('mongoose');

const fieldSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true,
    trim: true,
    maxLength: [50, 'Field name must be less than 50 characters']
  },
  crop: {
    type: String,
    required: true,
    trim: true
  },
  variety: String,
  area: {
    value: {
      type: Number,
      required: true,
      min: [0, 'Area must be positive']
    },
    unit: {
      type: String,
      required: true,
      enum: ['acre', 'hectare', 'bigha', 'guntha'],
      default: 'acre'
    }
  },
  soilType: {
    type: String,
    enum: ['clay', 'sandy', 'loamy', 'silt', 'peaty', 'chalky', 'saline'],
    default: 'loamy'
  },
  irrigationType: {
    type: String,
    enum: ['rainfed', 'drip', 'sprinkler', 'flood', 'furrow', 'other'],
    default: 'rainfed'
  },
  sowingDate: Date,
  expectedHarvestDate: Date,
  status: {
    type: String,
    enum: ['planning', 'sowing', 'growing', 'flowering', 'harvesting', 'harvested', 'fallow'],
    default: 'planning'
  },
  notes: String,
  images: [String],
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
fieldSchema.index({ userId: 1 });
// fieldSchema.index({ location: '2dsphere' }); // Temporarily disabled - causing geo validation issues
fieldSchema.index({ userId: 1, createdAt: -1 });
fieldSchema.index({ crop: 1 });
fieldSchema.index({ status: 1 });

module.exports = mongoose.model('Field', fieldSchema);