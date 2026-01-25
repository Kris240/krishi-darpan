/**
 * Direct Store Endpoint
 * 
 * This is a simple standalone endpoint for saving chat messages
 * directly to MongoDB without going through Express middleware.
 * 
 * To use this, run it with Node.js: node direct-store.js
 */

const mongoose = require('mongoose');
const http = require('http');
const url = require('url');

// MongoDB connection string
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/krishi_db';

// Define chat message schema
const chatMessageSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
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

// Create model
const ChatMessage = mongoose.model('ChatMessage', chatMessageSchema);

// Connect to MongoDB
mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log('✅ Connected to MongoDB');
})
.catch((error) => {
  console.error('❌ MongoDB connection error:', error);
  process.exit(1);
});

// Create HTTP server
const server = http.createServer(async (req, res) => {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  
  // Handle preflight OPTIONS request
  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }
  
  // Parse URL
  const parsedUrl = url.parse(req.url, true);
  const path = parsedUrl.pathname;
  
  console.log(`[${new Date().toISOString()}] ${req.method} ${path}`);
  
  // Handle direct message save endpoint
  if (path === '/save-message' && req.method === 'POST') {
    try {
      let body = '';
      req.on('data', chunk => {
        body += chunk.toString();
      });
      
      req.on('end', async () => {
        try {
          console.log('Received message body:', body);
          const messageData = JSON.parse(body);
          
          // Basic validation
          if (!messageData.text || !messageData.sender) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({
              success: false,
              message: 'Missing required fields: text and sender are required'
            }));
            return;
          }
          
          console.log('Parsed message data:', messageData);
          
          // Create and save chat message
          const chatMessage = new ChatMessage({
            userId: mongoose.Types.ObjectId.isValid(messageData.userId) 
              ? messageData.userId 
              : new mongoose.Types.ObjectId(),
            text: messageData.text,
            sender: messageData.sender,
            responseType: messageData.responseType,
            context: messageData.context,
            sessionId: messageData.sessionId || Date.now().toString(),
            timestamp: new Date()
          });
          
          await chatMessage.save();
          console.log('Message saved to chat_conversations collection');
          
          // Return success response
          res.writeHead(201, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: true,
            message: 'Chat message saved successfully',
            data: chatMessage
          }));
        } catch (error) {
          console.error('Error processing message:', error);
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: false,
            message: 'Failed to save message',
            error: error.message
          }));
        }
      });
    } catch (error) {
      console.error('Error in request handling:', error);
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: false,
        message: 'Internal server error',
        error: error.message
      }));
    }
  } else if (path === '/health') {
    // Health check endpoint
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      status: 'OK',
      timestamp: new Date().toISOString(),
      service: 'Chat Message Direct Store'
    }));
  } else {
    // Not found
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      success: false,
      message: 'Endpoint not found'
    }));
  }
});

// Start server
const PORT = process.env.DIRECT_STORE_PORT || 3001;
server.listen(PORT, () => {
  console.log(`Direct store server running on port ${PORT}`);
  console.log(`Endpoints:`);
  console.log(`- POST /save-message: Save chat message directly to MongoDB`);
  console.log(`- GET /health: Health check endpoint`);
});