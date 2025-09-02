// server.js
require('dotenv').config();
const express = require('express');
const http = require('http');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const { Server } = require('socket.io');

const authRoutes = require('./routes/auth');
const requestRoutes = require('./routes/requests');
const Request = require('./models/Request');
const User = require('./models/User');

const app = express();
const server = http.createServer(app);

// Socket.IO setup
const io = new Server(server, {
  cors: {
    origin: '*', // restrict in production to allowed domains
    methods: ['GET', 'POST']
  }
});

// Basic middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Rate limiter: protect from rapid requests
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300
});
app.use(limiter);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/requests', requestRoutes);

app.get("/", (req, res) => {
  res.send("M-Life Services server is running with Socket.IO + MongoDB!");
});

// Socket events
io.on('connection', (socket) => {
  console.log('Socket connected:', socket.id);

  // From first file: greet client
  socket.emit("server_message", "Welcome to M-Life real-time server!");

  socket.on("client_message", (msg) => {
    console.log("Client says:", msg);
    // Broadcast to all clients
    io.emit("server_message", `Client ${socket.id}: ${msg}`);
  });

  // Providers join a room for each service they offer
  socket.on('join_services', (services = []) => {
    services.forEach(s => {
      const room = `service:${s}`;
      socket.join(room);
      console.log(`Socket ${socket.id} joined ${room}`);
    });
  });

  socket.on('leave_services', (services = []) => {
    services.forEach(s => socket.leave(`service:${s}`));
  });

  socket.on('disconnect', () => {
    console.log('Socket disconnected:', socket.id);
  });
});

// Helper: emit request updates
async function emitRequestUpdate(request) {
  // inform customer socket via room `user:<username>`
  io.to(`user:${request.customer}`).emit('request_update', request);

  // inform providers in the service's room that a new pending request exists
  if (request.status === 'Pending') {
    io.to(`service:${request.service}`).emit('new_request', request);
  }

  // if accepted, notify assigned provider user room and customer
  if (request.status === 'Accepted') {
    io.to(`user:${request.assignedProvider}`).emit('request_update', request);
    io.to(`user:${request.customer}`).emit('request_update', request);
  }
}

// Expose helper to routes:
app.set('emitRequestUpdate', emitRequestUpdate);

// DB + start server
const PORT = process.env.PORT || 4000;
mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser:true, useUnifiedTopology:true })
  .then(() => {
    server.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
  });

module.exports = { io };
