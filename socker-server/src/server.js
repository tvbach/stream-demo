import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const httpServer = createServer(app);

// Configure CORS
const corsOptions = {
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true,
};

app.use(cors(corsOptions));
app.use(express.json());

// Initialize Socket.IO with CORS
const io = new Server(httpServer, {
  cors: corsOptions,
  pingTimeout: 60000,
  pingInterval: 25000,
});

// Store connected users
const connectedUsers = new Map();

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log(`✅ Client connected: ${socket.id}`);

  // Handle user registration
  socket.on('register', (userData) => {
    connectedUsers.set(socket.id, {
      id: socket.id,
      ...userData,
      connectedAt: new Date(),
    });
    console.log(`👤 User registered: ${userData.username || socket.id}`);
    
    // Broadcast updated user list
    io.emit('users:update', Array.from(connectedUsers.values()));
  });

  // Handle custom messages
  socket.on('message', (data) => {
    console.log(`📨 Message from ${socket.id}:`, data);
    
    // Broadcast to all clients including sender
    io.emit('message', {
      id: Date.now(),
      socketId: socket.id,
      username: connectedUsers.get(socket.id)?.username || 'Anonymous',
      message: data.message,
      timestamp: new Date(),
    });
  });

  // Handle private messages
  socket.on('private:message', ({ to, message }) => {
    console.log(`🔒 Private message from ${socket.id} to ${to}`);
    
    const sender = connectedUsers.get(socket.id);
    io.to(to).emit('private:message', {
      from: socket.id,
      username: sender?.username || 'Anonymous',
      message,
      timestamp: new Date(),
    });
  });

  // Handle room joining
  socket.on('room:join', (roomName) => {
    socket.join(roomName);
    console.log(`🚪 ${socket.id} joined room: ${roomName}`);
    
    socket.to(roomName).emit('room:user-joined', {
      socketId: socket.id,
      username: connectedUsers.get(socket.id)?.username || 'Anonymous',
      room: roomName,
    });
  });

  // Handle room leaving
  socket.on('room:leave', (roomName) => {
    socket.leave(roomName);
    console.log(`🚪 ${socket.id} left room: ${roomName}`);
    
    socket.to(roomName).emit('room:user-left', {
      socketId: socket.id,
      username: connectedUsers.get(socket.id)?.username || 'Anonymous',
      room: roomName,
    });
  });

  // Handle room messages
  socket.on('room:message', ({ room, message }) => {
    console.log(`📢 Room message in ${room} from ${socket.id}`);
    
    io.to(room).emit('room:message', {
      id: Date.now(),
      socketId: socket.id,
      username: connectedUsers.get(socket.id)?.username || 'Anonymous',
      room,
      message,
      timestamp: new Date(),
    });
  });

  // Handle typing indicator
  socket.on('typing:start', (data) => {
    socket.broadcast.emit('typing:start', {
      socketId: socket.id,
      username: connectedUsers.get(socket.id)?.username || 'Anonymous',
      ...data,
    });
  });

  socket.on('typing:stop', (data) => {
    socket.broadcast.emit('typing:stop', {
      socketId: socket.id,
      ...data,
    });
  });

  // Handle disconnection
  socket.on('disconnect', () => {
    const user = connectedUsers.get(socket.id);
    console.log(`❌ Client disconnected: ${socket.id}`);
    
    connectedUsers.delete(socket.id);
    
    // Broadcast updated user list
    io.emit('users:update', Array.from(connectedUsers.values()));
    
    if (user) {
      io.emit('user:disconnected', {
        socketId: socket.id,
        username: user.username || 'Anonymous',
      });
    }
  });

  // Handle errors
  socket.on('error', (error) => {
    console.error(`⚠️ Socket error from ${socket.id}:`, error);
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    uptime: process.uptime(),
    connectedClients: connectedUsers.size,
    timestamp: new Date(),
  });
});

// Get connected users endpoint
app.get('/users', (req, res) => {
  res.json({
    count: connectedUsers.size,
    users: Array.from(connectedUsers.values()),
  });
});

// Start server
const PORT = process.env.PORT || 3001;
httpServer.listen(PORT, () => {
  console.log(`🚀 Socket.IO server running on port ${PORT}`);
  console.log(`📡 CORS enabled for: ${corsOptions.origin}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  httpServer.close(() => {
    console.log('HTTP server closed');
  });
});
