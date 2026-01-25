const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const mongoose = require('mongoose');

const router = express.Router();

// Define a schema for chat messages if not already defined elsewhere
const chatMessageSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  text: {
    type: String,
    required: true
  },
  sender: {
    type: String,
    enum: ['user', 'bot'],
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  },
  sessionId: {
    type: String,
    required: true
  },
  responseType: String,
  context: mongoose.Schema.Types.Mixed,
  isRead: {
    type: Boolean,
    default: false
  }
}, { 
  timestamps: true,
  collection: 'chat_conversations' // Explicitly set the collection name
});

// Create the model if it doesn't exist
const ChatMessage = mongoose.models.ChatMessage || mongoose.model('ChatMessage', chatMessageSchema);

// POST /api/chat/messages - Save a new chat message
router.post('/messages', authenticateToken, async (req, res) => {
  try {
    const { text, sender, responseType, context, sessionId } = req.body;
    const userId = req.user.id || req.user._id;

    console.log('📩 Received authenticated chat message:', { text, sender, userId });

    const chatMessage = new ChatMessage({
      userId,
      text,
      sender,
      responseType,
      context,
      sessionId: sessionId || Date.now().toString(),
      timestamp: new Date()
    });

    await chatMessage.save();
    
    console.log('✅ Message saved to chat_conversations collection');

    res.status(201).json({
      success: true,
      message: 'Chat message saved successfully',
      data: chatMessage
    });
  } catch (error) {
    console.error('❌ Error saving chat message:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to save chat message',
      error: error.message
    });
  }
});

// POST /api/chat/messages-noauth - Save a new chat message without authentication (fallback)
router.post('/messages-noauth', async (req, res) => {
  try {
    const { text, sender, userId, responseType, context, sessionId } = req.body;
    
    if (!text || !sender || !userId) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: text, sender, and userId are required'
      });
    }

    console.log('📩 Received non-authenticated chat message:', { text, sender, userId });

    const chatMessage = new ChatMessage({
      userId: mongoose.Types.ObjectId.isValid(userId) ? userId : new mongoose.Types.ObjectId(),
      text,
      sender,
      responseType,
      context,
      sessionId: sessionId || Date.now().toString(),
      timestamp: new Date()
    });

    await chatMessage.save();
    
    console.log('✅ Message saved to chat_conversations collection (no auth)');

    res.status(201).json({
      success: true,
      message: 'Chat message saved successfully',
      data: chatMessage
    });
  } catch (error) {
    console.error('❌ Error saving chat message (no auth):', error);
    res.status(500).json({
      success: false,
      message: 'Failed to save chat message',
      error: error.message
    });
  }
});

// GET /api/chat/history - Get chat message history
router.get('/history', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const limit = parseInt(req.query.limit) || 50;
    
    const messages = await ChatMessage.find({ userId })
      .sort({ timestamp: -1 })
      .limit(limit)
      .lean();
    
    res.json({
      success: true,
      message: 'Chat history retrieved successfully',
      data: messages.reverse() // Return in chronological order
    });
  } catch (error) {
    console.error('Error retrieving chat history:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve chat history',
      error: error.message
    });
  }
});

// POST /api/chat/messages-direct - Direct save endpoint (bypasses most middleware)
router.post('/messages-direct', async (req, res) => {
  try {
    console.log('📩 Received direct message request');
    console.log('Headers:', req.headers);
    console.log('Body:', req.body);
    
    const { text, sender, userId, responseType, context, sessionId } = req.body;
    
    if (!text || !sender) {
      console.log('❌ Missing required fields');
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: text and sender are required'
      });
    }

    console.log('📝 Creating chat message document');
    const chatMessage = new ChatMessage({
      userId: userId || new mongoose.Types.ObjectId(),
      text,
      sender,
      responseType,
      context,
      sessionId: sessionId || Date.now().toString(),
      timestamp: new Date()
    });

    console.log('💾 Saving to database...');
    const savedMessage = await chatMessage.save();
    
    console.log('✅ Message saved successfully:', savedMessage);

    res.status(201).json({
      success: true,
      message: 'Chat message saved successfully via direct endpoint',
      data: chatMessage
    });
  } catch (error) {
    console.error('❌ Error in direct save:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to save message directly',
      error: error.toString(),
      stack: error.stack
    });
  }
});

// GET /api/chat - Get chat status (placeholder)
router.get('/', async (req, res) => {
  try {
    res.json({
      success: true,
      message: 'Chat service is active',
      data: {
        status: 'active',
        endpoints: ['/messages', '/messages-noauth', '/messages-direct', '/history']
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Chat service error'
    });
  }
});

module.exports = router;