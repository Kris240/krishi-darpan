const express = require('express');
const multer = require('multer');
const { authenticateToken } = require('../middleware/auth');
const SoilHealthCard = require('../models/SoilHealthCard');
const User = require('../models/User');

const router = express.Router();

// Configure multer for memory storage (we'll store base64 in database)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'), false);
    }
  }
});

// Sample nutrient values generator (simulating OCR/analysis results)
const generateSampleNutrientValues = () => {
  // Generate realistic soil nutrient values with some randomness
  const baseValues = {
    nitrogen: 200 + Math.floor(Math.random() * 150), // 200-350 kg/ha
    phosphorus: 15 + Math.floor(Math.random() * 25), // 15-40 kg/ha  
    potassium: 200 + Math.floor(Math.random() * 200), // 200-400 kg/ha
    ph: 6.0 + Math.random() * 3, // 6.0-9.0
    organicCarbon: 0.3 + Math.random() * 1.2, // 0.3-1.5%
    sulphur: 8 + Math.floor(Math.random() * 15), // 8-23 ppm
    zinc: 0.4 + Math.random() * 1.1, // 0.4-1.5 ppm
    boron: 0.3 + Math.random() * 0.9, // 0.3-1.2 ppm
    iron: 3.5 + Math.random() * 8.5 // 3.5-12 ppm
  };
  
  // Round pH to 1 decimal, others to appropriate precision
  baseValues.ph = Math.round(baseValues.ph * 10) / 10;
  baseValues.organicCarbon = Math.round(baseValues.organicCarbon * 100) / 100;
  baseValues.zinc = Math.round(baseValues.zinc * 100) / 100;
  baseValues.boron = Math.round(baseValues.boron * 100) / 100;
  baseValues.iron = Math.round(baseValues.iron * 10) / 10;
  
  return baseValues;
};

// Function to determine overall soil health
const assessSoilHealth = (analysisResults) => {
  let score = 0;
  const deficiencies = [];
  
  // Nitrogen assessment
  if (analysisResults.nitrogen >= 280) score += 20;
  else if (analysisResults.nitrogen >= 200) score += 15;
  else {
    score += 5;
    deficiencies.push({
      nutrient: 'Nitrogen',
      level: 'Low',
      recommendation: 'Apply nitrogen-rich fertilizers like Urea'
    });
  }
  
  // Phosphorus assessment
  if (analysisResults.phosphorus >= 22) score += 20;
  else if (analysisResults.phosphorus >= 15) score += 15;
  else {
    score += 5;
    deficiencies.push({
      nutrient: 'Phosphorus',
      level: 'Low', 
      recommendation: 'Apply DAP or SSP fertilizers'
    });
  }
  
  // Potassium assessment
  if (analysisResults.potassium >= 280) score += 20;
  else if (analysisResults.potassium >= 200) score += 15;
  else {
    score += 5;
    deficiencies.push({
      nutrient: 'Potassium',
      level: 'Low',
      recommendation: 'Apply MOP or organic matter'
    });
  }
  
  // pH assessment
  if (analysisResults.ph >= 6.0 && analysisResults.ph <= 8.0) score += 20;
  else if (analysisResults.ph >= 5.5 && analysisResults.ph <= 8.5) score += 15;
  else {
    score += 5;
    if (analysisResults.ph < 6.0) {
      deficiencies.push({
        nutrient: 'pH',
        level: 'Acidic',
        recommendation: 'Apply lime to increase soil pH'
      });
    } else {
      deficiencies.push({
        nutrient: 'pH', 
        level: 'Alkaline',
        recommendation: 'Apply gypsum to reduce soil pH'
      });
    }
  }
  
  // Organic carbon assessment
  if (analysisResults.organicCarbon >= 0.75) score += 20;
  else if (analysisResults.organicCarbon >= 0.5) score += 15;
  else {
    score += 5;
    deficiencies.push({
      nutrient: 'Organic Carbon',
      level: 'Low',
      recommendation: 'Apply farmyard manure or compost'
    });
  }
  
  // Determine overall health
  let overall;
  if (score >= 85) overall = 'Excellent';
  else if (score >= 70) overall = 'Good';
  else if (score >= 50) overall = 'Fair';
  else overall = 'Poor';
  
  return { overall, deficiencies };
};

// POST /api/shc/upload - Upload SHC image and get analysis
router.post('/upload', authenticateToken, upload.single('shcImage'), async (req, res) => {
  try {
    console.log('📤 SHC Upload Request received');
    console.log('📁 File info:', req.file ? 'File present' : 'No file');
    console.log('👤 User ID:', req.user?.userId);
    console.log('📝 Body:', req.body);

    if (!req.file) {
      console.log('❌ No file in request');
      return res.status(400).json({
        success: false,
        message: 'No image file uploaded'
      });
    }

    const { fieldId } = req.body;
    const userId = req.user._id;

    // Convert image to base64
    const imageBase64 = req.file.buffer.toString('base64');
    const imageUrl = `data:${req.file.mimetype};base64,${imageBase64}`;

    // Generate sample nutrient values (simulating OCR analysis)
    const analysisResults = generateSampleNutrientValues();
    
    // Assess soil health
    const soilHealth = assessSoilHealth(analysisResults);

    // Create new SHC record
    const shcData = {
      userId,
      imageUrl,
      imageData: imageBase64,
      analysisResults,
      soilHealth,
      validUntil: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000) // Valid for 1 year
    };

    if (fieldId) {
      shcData.fieldId = fieldId;
    }

    const soilHealthCard = new SoilHealthCard(shcData);
    
    // Generate fertilizer recommendations
    const recommendations = soilHealthCard.generateRecommendations();
    soilHealthCard.fertilizerRecommendations = recommendations;

    await soilHealthCard.save();

    // Update user's uploaded_shc status
    await User.findByIdAndUpdate(userId, { uploaded_shc: true });
    console.log('✅ User uploaded_shc status updated to true');

    // Return response with analysis results and recommendations
    res.json({
      success: true,
      message: 'SHC uploaded and analyzed successfully',
      data: {
        shcId: soilHealthCard._id,
        analysisResults,
        soilHealth,
        fertilizerRecommendations: recommendations,
        testDate: soilHealthCard.testDate,
        validUntil: soilHealthCard.validUntil
      }
    });

  } catch (error) {
    console.error('SHC upload error:', error);
    res.status(500).json({
      success: false,
      message: 'Error processing SHC upload',
      error: error.message
    });
  }
});

// GET /api/shc - Get user's SHC records
router.get('/', authenticateToken, async (req, res) => {
  try {
    const userId = req.user._id;
    const { active = true } = req.query;

    const query = { userId };
    if (active !== 'false') {
      query.isActive = true;
    }

    const shcRecords = await SoilHealthCard.find(query)
      .populate('fieldId', 'name area')
      .sort({ testDate: -1 })
      .select('-imageData'); // Exclude large base64 data from list

    res.json({
      success: true,
      data: shcRecords
    });

  } catch (error) {
    console.error('Error fetching SHC records:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching SHC records'
    });
  }
});

// GET /api/shc/status - Check if user has uploaded SHC
router.get('/status', authenticateToken, async (req, res) => {
  try {
    const userId = req.user._id;
    
    // Check user's uploaded_shc status
    const user = await User.findById(userId);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Also get the latest SHC record for additional details
    const latestSHC = await SoilHealthCard.findOne({ 
      userId, 
      isActive: true 
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      data: {
        hasUploadedSHC: user.uploaded_shc,
        uploadDate: latestSHC?.createdAt || null,
        shcId: latestSHC?._id || null,
        validUntil: latestSHC?.validUntil || null
      }
    });

  } catch (error) {
    console.error('Error checking SHC status:', error);
    res.status(500).json({
      success: false,
      message: 'Error checking SHC status'
    });
  }
});

// GET /api/shc/:id - Get specific SHC record
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const userId = req.user._id;
    const { id } = req.params;

    const shcRecord = await SoilHealthCard.findOne({
      _id: id,
      userId
    }).populate('fieldId', 'name area');

    if (!shcRecord) {
      return res.status(404).json({
        success: false,
        message: 'SHC record not found'
      });
    }

    res.json({
      success: true,
      data: shcRecord
    });

  } catch (error) {
    console.error('Error fetching SHC record:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching SHC record'
    });
  }
});

// PUT /api/shc/:id/deactivate - Deactivate SHC record
router.put('/:id/deactivate', authenticateToken, async (req, res) => {
  try {
    const userId = req.user._id;
    const { id } = req.params;

    const shcRecord = await SoilHealthCard.findOneAndUpdate(
      { _id: id, userId },
      { isActive: false },
      { new: true }
    );

    if (!shcRecord) {
      return res.status(404).json({
        success: false,
        message: 'SHC record not found'
      });
    }

    res.json({
      success: true,
      message: 'SHC record deactivated successfully',
      data: shcRecord
    });

  } catch (error) {
    console.error('Error deactivating SHC record:', error);
    res.status(500).json({
      success: false,
      message: 'Error deactivating SHC record'
    });
  }
});



module.exports = router;