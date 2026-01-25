const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const Field = require('../models/Field');

const router = express.Router();

// GET /api/fields - Get all user fields
router.get('/', authenticateToken, async (req, res) => {
  try {
    const fields = await Field.find({ userId: req.userId })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: fields
    });
  } catch (error) {
    console.error('Get fields error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch fields'
    });
  }
});

// POST /api/fields - Create new field
router.post('/', authenticateToken, async (req, res) => {
  try {
    // Exclude location field to avoid geo validation issues
    const { location, ...bodyWithoutLocation } = req.body;
    const fieldData = {
      ...bodyWithoutLocation,
      userId: req.userId
    };

    console.log('🌱 Creating field with cleaned data:', fieldData);

    const field = new Field(fieldData);
    await field.save();

    res.status(201).json({
      success: true,
      message: 'Field created successfully',
      data: field
    });
  } catch (error) {
    console.error('Create field error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create field'
    });
  }
});

// GET /api/fields/:id - Get specific field
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const field = await Field.findOne({ 
      _id: req.params.id, 
      userId: req.userId 
    });

    if (!field) {
      return res.status(404).json({
        success: false,
        message: 'Field not found'
      });
    }

    res.json({
      success: true,
      data: field
    });
  } catch (error) {
    console.error('Get field error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch field'
    });
  }
});

// PUT /api/fields/:id - Update field
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const field = await Field.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      { ...req.body, updatedAt: new Date() },
      { new: true, runValidators: true }
    );

    if (!field) {
      return res.status(404).json({
        success: false,
        message: 'Field not found'
      });
    }

    res.json({
      success: true,
      message: 'Field updated successfully',
      data: field
    });
  } catch (error) {
    console.error('Update field error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update field'
    });
  }
});

// DELETE /api/fields/:id - Delete field
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const field = await Field.findOneAndDelete({ 
      _id: req.params.id, 
      userId: req.userId 
    });

    if (!field) {
      return res.status(404).json({
        success: false,
        message: 'Field not found'
      });
    }

    res.json({
      success: true,
      message: 'Field deleted successfully'
    });
  } catch (error) {
    console.error('Delete field error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete field'
    });
  }
});

module.exports = router;