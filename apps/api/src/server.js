const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const { verifyToken } = require('./middleware/authMiddleware');
require('dotenv').config();

const http = require('http');
const { Server } = require('socket.io');
const roomRoutes = require('./routes/rooms');
const userRoutes = require('./routes/users');
const socketHandler = require('./sockets/socketHandler');
const helmet = require('helmet');
const { apiLimiter } = require('./middleware/rateLimiter');

// Configuration Validation
const requiredEnv = ['MONGO_URI', 'JWT_SECRET'];
requiredEnv.forEach(key => {
  if (!process.env[key]) {
    console.error(`ERROR: Missing required environment variable: ${key}`);
    process.exit(1);
  }
});

const MONGO_URI = process.env.MONGO_URI;
const PORT = process.env.PORT || 8080;
const origins = process.env.ALLOWED_ORIGINS 
  ? process.env.ALLOWED_ORIGINS.split(',') 
  : ['http://localhost:8081'];

const app = express();
const server = http.createServer(app);

// Security Middleware
app.use(helmet());
app.use(cors({
  origin: origins,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));
app.use(apiLimiter);
app.use(express.json());

// DB connection
mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

app.use('/api/v1/rooms', roomRoutes);
app.use('/api/v1/users', userRoutes);

app.get('/', (req, res) => {
  res.send('Hunter Assassin Shadow Protocol API - Production Ready Config Enabled');
});

// Protected route snippet
app.get('/api/v1/auth/me', verifyToken, (req, res) => {
  res.json({ message: "Authenticated", user: req.user });
});

// Initialize real-time sockets
// io initialization assumed to be handled by socketHandler or similar
socketHandler(server); 

server.listen(PORT, () => {
  console.log(`API & Socket running on port ${PORT}`);
});
