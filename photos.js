const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const store = require('./store');

// Configure multer for photo uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, 'public', 'uploads'));
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: function (req, file, cb) {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'));
    }
  }
});

// Upload photo
router.post('/upload', upload.single('photo'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }
    
    const photoData = {
      filename: req.file.filename,
      originalName: req.file.originalname,
      path: `/uploads/${req.file.filename}`,
      caption: req.body.caption || '',
      category: req.body.category || 'general',
      uploadedBy: req.body.uploadedBy || 'anonymous'
    };
    
    const photo = store.addPhoto(photoData);
    
    // Emit real-time notification
    const io = req.app.get('io');
    if (io) {
      io.emit('new-photo', photo);
    }
    
    res.status(201).json({ 
      success: true, 
      message: 'Photo uploaded successfully',
      data: photo 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get all photos
router.get('/', (req, res) => {
  const photos = store.getPhotos();
  res.json({ success: true, data: photos });
});

// Get photos by category
router.get('/category/:category', (req, res) => {
  const category = req.params.category;
  const photos = store.getPhotos().filter(p => p.category === category);
  res.json({ success: true, data: photos });
});

// Delete photo (admin only)
router.delete('/:id', (req, res) => {
  const photo = store.photos.find(p => p.id === req.params.id);
  if (!photo) {
    return res.status(404).json({ success: false, message: 'Photo not found' });
  }
  
  const index = store.photos.indexOf(photo);
  store.photos.splice(index, 1);
  
  res.json({ success: true, message: 'Photo deleted successfully' });
});

module.exports = router;
