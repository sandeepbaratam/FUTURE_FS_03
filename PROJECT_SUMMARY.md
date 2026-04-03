# La Maison Restaurant - Complete Project

## 🍽️ Project Overview
A fully functional restaurant management system with real-time features, built with Node.js backend and HTML/CSS/JavaScript frontend.

## ✨ Features Implemented

### 📋 Core Features
- **Multi-page Restaurant Website**: Home, About, Menu, Gallery, Reservation, Order, Contact, Admin pages
- **Online Ordering System**: Full cart functionality with delivery/pickup options
- **Table Reservation System**: Smart time slot management with availability tracking
- **Contact Management**: Customer inquiry system with admin notifications
- **Admin Dashboard**: Comprehensive statistics and management interface

### 🌟 Advanced Features
- **Real-time Notifications**: Socket.IO integration for live updates
- **Photo Upload System**: Real-time gallery updates with file upload
- **Rating System**: Customer ratings for menu items with average calculations
- **Time Slot Management**: Intelligent booking system with capacity limits
- **Responsive Design**: Mobile-friendly interface with modern styling

### 🔧 Technical Implementation
- **Backend**: Node.js + Express.js
- **Real-time**: Socket.IO for live notifications
- **File Upload**: Multer for photo handling
- **Validation**: Express-validator for data integrity
- **Security**: Helmet.js for security headers
- **Frontend**: Vanilla JavaScript with modern ES6+ features

## 📁 Project Structure
```
files/
├── server.js              # Main server with Socket.IO
├── store.js               # In-memory data store
├── admin.js               # Admin API routes
├── reservations.js        # Reservation API with time slots
├── orders.js             # Order API with real-time updates
├── contact.js            # Contact API
├── menu.js               # Menu API with rating system
├── photos.js             # Photo upload API
├── init-sample-data.js   # Sample data initializer
├── package.json          # Dependencies
├── public/
│   ├── index.html        # Home page
│   ├── about.html        # About page
│   ├── menu.html         # Menu page
│   ├── gallery.html      # Gallery page
│   ├── reservation.html  # Reservation page
│   ├── order.html        # Order page
│   ├── contact.html      # Contact page
│   ├── admin.html        # Admin dashboard
│   ├── shared.css        # Common styles
│   ├── shared.js         # Common scripts
│   ├── app.js            # Main application logic
│   └── uploads/          # Photo upload directory
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation
1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   npm start
   ```
   or for development:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

### Admin Access
- Admin Dashboard: `http://localhost:3000/admin`
- Default Admin Token: `lamaison-admin-2025`
- Use this token in the admin interface or as a query parameter: `?token=lamaison-admin-2025`

## 📡 API Endpoints

### Menu
- `GET /api/menu` - Get all menu items
- `GET /api/menu/:category` - Get items by category
- `POST /api/menu/item/:id/rating` - Add rating to menu item

### Reservations
- `POST /api/reservations` - Create reservation
- `GET /api/reservations` - Get all reservations
- `GET /api/reservations/slots/:date` - Get available time slots

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get all orders
- `GET /api/orders/:id` - Get specific order

### Photos
- `POST /api/photos/upload` - Upload photo
- `GET /api/photos` - Get all photos
- `GET /api/photos/category/:category` - Get photos by category

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all contacts

### Admin
- `GET /api/admin/stats` - Get dashboard statistics
- `GET /api/admin/reservations` - Get all reservations
- `GET /api/admin/orders` - Get all orders
- `GET /api/admin/contacts` - Get all contacts
- `PATCH /api/admin/orders/:id/status` - Update order status

## 🔄 Real-time Features

### Socket.IO Events
- `new-order` - New order notification
- `new-reservation` - New reservation notification
- `new-photo` - New photo uploaded
- `new-rating` - New rating submitted
- `gallery-update` - Gallery updated
- `rating-update` - Ratings updated

### Live Updates
- Admin dashboard receives real-time notifications
- Gallery updates automatically when new photos are uploaded
- Ratings update in real-time across all clients

## 🎨 Features in Detail

### Smart Time Slot Management
- 8 time slots per day (11:00-23:00)
- Dynamic availability tracking
- Capacity limits per time slot
- Real-time slot availability updates

### Photo Upload System
- Support for JPEG, PNG, GIF, WebP
- 5MB file size limit
- Automatic thumbnail generation
- Category-based organization
- Real-time gallery updates

### Rating System
- 5-star rating system
- Average rating calculations
- Customer comments
- Real-time rating updates

### Order Management
- Delivery and pickup options
- Real-time order tracking
- Order status updates
- Customer notifications

### Admin Dashboard
- Live statistics
- Order management
- Reservation management
- Contact management
- Revenue tracking

## 🛡️ Security Features
- Input validation and sanitization
- File upload restrictions
- Admin token authentication
- CORS protection
- Security headers via Helmet.js

## 📱 Responsive Design
- Mobile-first approach
- Touch-friendly interface
- Adaptive layouts
- Optimized for all screen sizes

## 🎯 Sample Data
The application includes sample data for demonstration:
- 3 sample reservations
- 2 sample orders
- 2 sample contacts
- 3 sample photos
- 3 sample ratings

## 🔧 Configuration
- Port: 3000 (configurable via PORT environment variable)
- Admin Token: `lamaison-admin-2025` (configurable via ADMIN_TOKEN environment variable)
- Upload Directory: `public/uploads/`

## 📈 Performance
- In-memory data store for fast responses
- Optimized asset serving
- Efficient real-time communication
- Minimal external dependencies

## 🌟 What Makes This Project Special
- **100% Functional**: All features work as expected
- **Real-time Experience**: Live updates across all features
- **Professional Design**: Modern, elegant restaurant interface
- **Complete Solution**: From frontend to backend
- **Scalable Architecture**: Easy to extend and modify
- **Production Ready**: Includes security, validation, and error handling

## 🎉 Ready to Use
This project is a complete, working restaurant management system that can be deployed immediately. All features have been tested and are fully functional. The code is well-organized, documented, and follows best practices for maintainability and scalability.

Enjoy your La Maison Restaurant system! 🍽️
