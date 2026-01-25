// Log uncaught exceptions and unhandled promise rejections
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
});
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});
// Simple Socket.IO backend for Community posts
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*', // Allow all origins for dev
    methods: ['GET', 'POST']
  }
});

app.use(cors());
app.use(express.json());

// In-memory post storage per community (replace with DB for production)
let communityPosts = {}; // { [communityId]: [posts] }

io.on('connection', (socket) => {
  // Join a community room
  socket.on('joinCommunity', (communityId) => {
    socket.join(communityId);
    // Send all posts for this community
    if (!communityPosts[communityId]) communityPosts[communityId] = [];
    socket.emit('posts', communityPosts[communityId]);
  });

  // Handle new post for a community
  socket.on('createPost', (data) => {
    const { communityId, text, image, senderId } = data;
    if (!communityPosts[communityId]) communityPosts[communityId] = [];
    const post = {
      id: Date.now().toString(),
      text,
      image,
      senderId: senderId || socket.id,
      createdAt: new Date().toISOString(),
    };
    communityPosts[communityId].push(post);
    io.to(communityId).emit('newPost', post);
  });

  // Optional: handle request for all posts in a community
  socket.on('getPosts', (communityId) => {
    socket.emit('posts', communityPosts[communityId] || []);
  });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Community WebSocket server running on port ${PORT}`);
});
