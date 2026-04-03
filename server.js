require('dotenv').config();
const express = require('express');
const cors    = require('cors');
const helmet  = require('helmet');
const path    = require('path');
const http    = require('http');
const socketIo = require('socket.io');

const reservationRoutes = require('./reservations');
const contactRoutes     = require('./contact');
const orderRoutes       = require('./orders');
const menuRoutes        = require('./menu');
const adminRoutes       = require('./admin');
const photoRoutes       = require('./photos');
const app  = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});
const PORT = process.env.PORT || 3000;

app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// API Routes
app.use('/api/reservations', reservationRoutes);
app.use('/api/contact',      contactRoutes);
app.use('/api/orders',       orderRoutes);
app.use('/api/menu',         menuRoutes);
app.use('/api/admin',        adminRoutes);
app.use('/api/photos',       photoRoutes);

app.get('/api/health', (req, res) =>
  res.json({ status: 'OK', time: new Date().toISOString() })
);

// Page Routes — each page gets its own URL
app.get('/index',            (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));
app.get('/about',       (req, res) => res.sendFile(path.join(__dirname, 'public', 'about.html')));
app.get('/menu',        (req, res) => res.sendFile(path.join(__dirname, 'public', 'menu.html')));
app.get('/gallery',     (req, res) => res.sendFile(path.join(__dirname, 'public', 'gallery.html')));
app.get('/reservation', (req, res) => res.sendFile(path.join(__dirname, 'public', 'reservation.html')));
app.get('/order',       (req, res) => res.sendFile(path.join(__dirname, 'public', 'order.html')));
app.get('/contact',     (req, res) => res.sendFile(path.join(__dirname, 'public', 'contact.html')));
app.get('/admin',       (req, res) => res.sendFile(path.join(__dirname, 'public', 'admin.html')));

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Server error.' });
});

// Socket.IO for real-time features
io.on('connection', (socket) => {
  console.log('New client connected:', socket.id);
  
  socket.on('join-admin', () => {
    socket.join('admin');
    socket.emit('admin-connected', { message: 'Connected to admin dashboard' });
  });
  
  socket.on('new-order', (orderData) => {
    socket.to('admin').emit('order-notification', orderData);
  });
  
  socket.on('new-reservation', (reservationData) => {
    socket.to('admin').emit('reservation-notification', reservationData);
  });
  
  socket.on('new-photo', (photoData) => {
    socket.to('admin').emit('photo-notification', photoData);
    socket.broadcast.emit('gallery-update', photoData);
  });
  
  socket.on('new-rating', (ratingData) => {
    socket.to('admin').emit('rating-notification', ratingData);
    socket.broadcast.emit('rating-update', ratingData);
  });
  
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// Make io accessible to routes
app.set('io', io);

// Initialize sample data on startup
const { initializeSampleData } = require('./init-sample-data');
initializeSampleData();

server.listen(PORT, () => {
  console.log(`
  ╔══════════════════════════════════════════╗
  ║   🍽  La Maison — Multi-Page Server      ║
  ║   http://localhost:${PORT}                  ║
  ║                                          ║
  ║   Pages:                                 ║
  ║   /            Home                      ║
  ║   /about        About                    ║
  ║   /menu         Menu                     ║
  ║   /gallery      Gallery                  ║
  ║   /reservation  Book a Table             ║
  ║   /order        Order Online             ║
  ║   /contact      Contact                  ║
  ║   /admin        Admin Dashboard          ║
  ╚══════════════════════════════════════════╝
  `);
});

module.exports = app;
