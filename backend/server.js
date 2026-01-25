const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();

// Security middleware
app.use(helmet());
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept', 'X-Requested-With']
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 minutes
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  console.log('Headers:', req.headers);
  if (req.method === 'POST' || req.method === 'PUT') {
    console.log('Body:', JSON.stringify(req.body).substring(0, 200) + (JSON.stringify(req.body).length > 200 ? '...' : ''));
  }
  next();
});

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/krishi_db', {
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

// Import routes
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const fieldRoutes = require('./routes/fields');
const weatherRoutes = require('./routes/weather');
const marketRoutes = require('./routes/market');
const chatRoutes = require('./routes/chat');
const shcRoutes = require('./routes/shc');

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/fields', fieldRoutes);
app.use('/api/weather', weatherRoutes);
app.use('/api/market', marketRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/shc', shcRoutes);

// Proxy for plant disease prediction (Python API)
app.post('/api/classify', async (req, res) => {
  try {
    const contentType = req.headers['content-type'] || '';
    let form = new (require('form-data'))();
    if (contentType.includes('application/json')) {
      // JSON body with base64 image
      const imageData = req.body.image;
      if (!imageData) return res.status(400).json({ error: 'No image provided' });
      const buffer = Buffer.from(imageData, 'base64');
      form.append('file', buffer, { filename: 'plant.jpg', contentType: 'image/jpeg' });
    } else if (contentType.includes('multipart/form-data') && req.files && req.files.file) {
      // Multipart upload
      form.append('file', req.files.file.data, { filename: req.files.file.name, contentType: req.files.file.mimetype });
    } else {
      return res.status(400).json({ error: 'No image provided' });
    }

    const pythonUrl = `http://${process.env.API_HOST || 'localhost'}:${process.env.PLANT_DISEASE_PORT || 5006}/predict`;
    const axios = require('axios');
    const response = await axios.post(pythonUrl, form, {
      headers: form.getHeaders(),
      maxContentLength: Infinity,
      maxBodyLength: Infinity
    });
    res.json(response.data);
  } catch (error) {
    console.error('Proxy classify error:', error?.response?.data || error.message);
    res.status(error?.response?.status || 500).json({ error: error?.response?.data?.error || error.message });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Krishi Backend API Server',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth/register, /api/auth/login',
      users: '/api/users/profile',
      fields: '/api/fields',
      weather: '/api/weather',
      market: '/api/market',
      chat: '/api/chat',
      shc: '/api/shc'
    }
  });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Server Error:', error);
  
  if (error.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      message: 'Validation Error',
      errors: Object.values(error.errors).map(err => err.message)
    });
  }

  if (error.code === 11000) {
    return res.status(400).json({
      success: false,
      message: 'Duplicate entry',
      field: Object.keys(error.keyPattern)[0]
    });
  }

  res.status(error.status || 500).json({
    success: false,
    message: error.message || 'Internal server error'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

const PORT = process.env.PORT || 3000;
const HOST = '0.0.0.0'; // Listen on all interfaces for mobile access
const API_HOST = process.env.API_HOST || 'localhost';

app.listen(PORT, HOST, () => {
  console.log(`🚀 Server running on ${HOST}:${PORT}`);
  console.log(`📱 API Base URL: http://${API_HOST}:${PORT}/api`);
  console.log(`🏥 Health Check: http://${API_HOST}:${PORT}/health`);
});

module.exports = app;