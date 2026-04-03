// Sample data initializer for La Maison Restaurant
const store = require('./store');

// Sample reservations
const sampleReservations = [
  {
    name: 'John Smith',
    email: 'john.smith@email.com',
    phone: '+1 555-0101',
    date: '2026-03-19',
    time: '19:00',
    guests: 4,
    specialRequests: 'Window table preferred, celebrating anniversary'
  },
  {
    name: 'Emily Johnson',
    email: 'emily.j@email.com',
    phone: '+1 555-0102',
    date: '2026-03-19',
    time: '20:30',
    guests: 2,
    specialRequests: 'Vegetarian options needed'
  },
  {
    name: 'Michael Brown',
    email: 'michael.b@email.com',
    phone: '+1 555-0103',
    date: '2026-03-20',
    time: '18:00',
    guests: 6,
    specialRequests: 'Business dinner, quiet area requested'
  }
];

// Sample orders
const sampleOrders = [
  {
    customerName: 'Sarah Wilson',
    customerEmail: 'sarah.w@email.com',
    customerPhone: '+1 555-0104',
    orderType: 'delivery',
    address: '123 Main St, Apt 4B, New York, NY 10001',
    specialInstructions: 'Please call upon arrival, buzzer #4B',
    items: [
      { id: 5, name: 'Margherita Pizza', price: 14.99, quantity: 2 },
      { id: 10, name: 'Crème Brûlée', price: 10.99, quantity: 1 }
    ]
  },
  {
    customerName: 'David Lee',
    customerEmail: 'david.lee@email.com',
    customerPhone: '+1 555-0105',
    orderType: 'pickup',
    address: '',
    specialInstructions: 'Will pick up at 7:30 PM',
    items: [
      { id: 4, name: 'Spaghetti Carbonara', price: 16.99, quantity: 1 },
      { id: 1, name: 'Truffle Arancini', price: 12.99, quantity: 1 },
      { id: 13, name: 'House Wine', price: 8.99, quantity: 1 }
    ]
  }
];

// Sample contacts
const sampleContacts = [
  {
    name: 'Robert Taylor',
    email: 'robert.taylor@email.com',
    subject: 'Private Event Inquiry',
    message: 'I would like to inquire about hosting a private corporate dinner for approximately 20 people in late April. Could you provide information about your private dining options and pricing?'
  },
  {
    name: 'Lisa Anderson',
    email: 'lisa.a@email.com',
    subject: 'Gluten-free options',
    message: 'Do you have gluten-free menu options available? My husband has celiac disease and we would love to celebrate our anniversary at your restaurant.'
  }
];

// Sample photos
const samplePhotos = [
  {
    filename: 'restaurant-exterior.jpg',
    originalName: 'restaurant-exterior.jpg',
    path: '/uploads/restaurant-exterior.jpg',
    caption: 'Beautiful evening view of La Maison',
    category: 'restaurant',
    uploadedBy: 'admin'
  },
  {
    filename: 'chef-special.jpg',
    originalName: 'chef-special.jpg',
    path: '/uploads/chef-special.jpg',
    caption: 'Chef preparing our signature dish',
    category: 'kitchen',
    uploadedBy: 'admin'
  },
  {
    filename: 'dining-area.jpg',
    originalName: 'dining-area.jpg',
    path: '/uploads/dining-area.jpg',
    caption: 'Elegant main dining room',
    category: 'restaurant',
    uploadedBy: 'admin'
  }
];

// Sample ratings
const sampleRatings = [
  {
    itemId: 5,
    rating: 5,
    comment: 'Best pizza I\'ve ever had! Perfect crust and fresh ingredients.',
    customerName: 'Pizza Lover'
  },
  {
    itemId: 4,
    rating: 4,
    comment: 'Very authentic carbonara, just like in Rome!',
    customerName: 'Food Critic'
  },
  {
    itemId: 10,
    rating: 5,
    comment: 'Silky smooth custard with perfectly caramelized top. Divine!',
    customerName: 'Dessert Fan'
  }
];

// Initialize sample data
function initializeSampleData() {
  console.log('Initializing sample data...');
  
  // Add sample reservations
  sampleReservations.forEach(reservation => {
    store.addReservation(reservation);
    console.log(`Added reservation for ${reservation.name}`);
  });
  
  // Add sample orders
  sampleOrders.forEach(order => {
    store.addOrder(order);
    console.log(`Added order for ${order.customerName}`);
  });
  
  // Add sample contacts
  sampleContacts.forEach(contact => {
    store.addContact(contact);
    console.log(`Added contact from ${contact.name}`);
  });
  
  // Add sample photos
  samplePhotos.forEach(photo => {
    store.addPhoto(photo);
    console.log(`Added photo: ${photo.caption}`);
  });
  
  // Add sample ratings
  sampleRatings.forEach(rating => {
    store.addRating(rating);
    console.log(`Added rating for item ${rating.itemId}`);
  });
  
  console.log('Sample data initialization complete!');
  console.log(`Total reservations: ${store.getReservations().length}`);
  console.log(`Total orders: ${store.getOrders().length}`);
  console.log(`Total contacts: ${store.getContacts().length}`);
  console.log(`Total photos: ${store.getPhotos().length}`);
  console.log(`Total ratings: ${store.getRatings().length}`);
}

// Run initialization if this file is executed directly
if (require.main === module) {
  initializeSampleData();
}

module.exports = { initializeSampleData, sampleReservations, sampleOrders, sampleContacts, samplePhotos, sampleRatings };
