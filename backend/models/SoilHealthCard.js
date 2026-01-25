const mongoose = require('mongoose');

const soilHealthCardSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  fieldId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Field',
    required: false
  },
  imageUrl: {
    type: String,
    required: true
  },
  imageData: {
    type: String, // Base64 encoded image data
    required: true
  },
  analysisResults: {
    nitrogen: {
      type: Number,
      required: true
    },
    phosphorus: {
      type: Number,
      required: true
    },
    potassium: {
      type: Number,
      required: true
    },
    ph: {
      type: Number,
      required: true
    },
    organicCarbon: {
      type: Number,
      required: true
    },
    sulphur: {
      type: Number,
      required: false
    },
    zinc: {
      type: Number,
      required: false
    },
    boron: {
      type: Number,
      required: false
    },
    iron: {
      type: Number,
      required: false
    }
  },
  fertilizerRecommendations: [{
    fertilizerType: {
      type: String,
      required: true
    },
    dosage: {
      type: String,
      required: true
    },
    applicationTime: {
      type: String,
      required: true
    },
    cost: {
      type: Number,
      required: false
    },
    priority: {
      type: String,
      enum: ['High', 'Medium', 'Low'],
      default: 'Medium'
    }
  }],
  soilHealth: {
    overall: {
      type: String,
      enum: ['Excellent', 'Good', 'Fair', 'Poor'],
      required: true
    },
    deficiencies: [{
      nutrient: String,
      level: String,
      recommendation: String
    }]
  },
  isActive: {
    type: Boolean,
    default: true
  },
  testDate: {
    type: Date,
    default: Date.now
  },
  validUntil: {
    type: Date,
    required: true
  }
}, {
  timestamps: true
});

// Create indexes for better performance
soilHealthCardSchema.index({ userId: 1, isActive: 1 });
soilHealthCardSchema.index({ fieldId: 1 });
soilHealthCardSchema.index({ testDate: -1 });

// Virtual to check if SHC is still valid
soilHealthCardSchema.virtual('isValid').get(function() {
  return this.validUntil > new Date();
});

// Method to generate fertilizer recommendations based on soil analysis
soilHealthCardSchema.methods.generateRecommendations = function() {
  const recommendations = [];
  const { nitrogen, phosphorus, potassium, ph, organicCarbon } = this.analysisResults;
  
  // Nitrogen recommendations
  if (nitrogen < 280) { // Low nitrogen
    recommendations.push({
      fertilizerType: 'Urea (46% N)',
      dosage: `${Math.ceil((280 - nitrogen) * 2.2)} kg/acre`,
      applicationTime: 'Apply in 2-3 splits during crop growth',
      priority: 'High'
    });
  }
  
  // Phosphorus recommendations
  if (phosphorus < 22) { // Low phosphorus
    recommendations.push({
      fertilizerType: 'DAP (18-46-0)',
      dosage: `${Math.ceil((22 - phosphorus) * 1.5)} kg/acre`,
      applicationTime: 'Apply at sowing/planting time',
      priority: 'High'
    });
  }
  
  // Potassium recommendations
  if (potassium < 280) { // Low potassium
    recommendations.push({
      fertilizerType: 'MOP (Muriate of Potash)',
      dosage: `${Math.ceil((280 - potassium) * 1.7)} kg/acre`,
      applicationTime: 'Apply before flowering stage',
      priority: 'Medium'
    });
  }
  
  // pH management
  if (ph < 6.0) { // Acidic soil
    recommendations.push({
      fertilizerType: 'Lime (CaCO3)',
      dosage: `${Math.ceil((6.5 - ph) * 500)} kg/acre`,
      applicationTime: 'Apply 2-3 weeks before sowing',
      priority: 'High'
    });
  } else if (ph > 8.5) { // Alkaline soil
    recommendations.push({
      fertilizerType: 'Gypsum (CaSO4)',
      dosage: `${Math.ceil((ph - 8.0) * 400)} kg/acre`,
      applicationTime: 'Apply and incorporate before sowing',
      priority: 'Medium'
    });
  }
  
  // Organic matter enhancement
  if (organicCarbon < 0.5) { // Low organic matter
    recommendations.push({
      fertilizerType: 'FYM (Farm Yard Manure)',
      dosage: '8-10 tons/acre',
      applicationTime: 'Apply 2-3 weeks before sowing',
      priority: 'Medium'
    });
  }
  
  // Balanced fertilizer for overall health
  recommendations.push({
    fertilizerType: 'NPK Complex (12-32-16)',
    dosage: '50-75 kg/acre',
    applicationTime: 'Apply at sowing as basal dose',
    priority: 'Medium'
  });
  
  return recommendations;
};

module.exports = mongoose.model('SoilHealthCard', soilHealthCardSchema);