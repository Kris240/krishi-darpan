const express = require('express');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// GET /api/market - Get market prices (placeholder)
router.get('/', authenticateToken, async (req, res) => {
  try {
    res.json({
      success: true,
      message: 'Market endpoint ready for integration',
      data: null
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Market service error'
    });
  }
});

module.exports = router;