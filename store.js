const { v4: uuidv4 } = require('uuid');

const store = {
  reservations: [],
  contacts: [],
  orders: [],
  photos: [],
  ratings: [],
  timeSlots: {
    '11:00-12:30': { maxTables: 10, booked: 0 },
    '12:30-14:00': { maxTables: 10, booked: 0 },
    '14:00-15:30': { maxTables: 8, booked: 0 },
    '15:30-17:00': { maxTables: 8, booked: 0 },
    '17:00-18:30': { maxTables: 10, booked: 0 },
    '18:30-20:00': { maxTables: 12, booked: 0 },
    '20:00-21:30': { maxTables: 10, booked: 0 },
    '21:30-23:00': { maxTables: 8, booked: 0 }
  },

  addReservation(data) {
    const r = { id: uuidv4(), ...data, status: 'confirmed', createdAt: new Date().toISOString() };
    this.reservations.push(r);
    
    // Update time slot availability
    const slotKey = this.findTimeSlot(r.time);
    if (slotKey && this.timeSlots[slotKey]) {
      this.timeSlots[slotKey].booked++;
    }
    
    return r;
  },
  
  findTimeSlot(time) {
    const hour = parseInt(time.split(':')[0]);
    if (hour >= 11 && hour < 12.5) return '11:00-12:30';
    if (hour >= 12.5 && hour < 14) return '12:30-14:00';
    if (hour >= 14 && hour < 15.5) return '14:00-15:30';
    if (hour >= 15.5 && hour < 17) return '15:30-17:00';
    if (hour >= 17 && hour < 18.5) return '17:00-18:30';
    if (hour >= 18.5 && hour < 20) return '18:30-20:00';
    if (hour >= 20 && hour < 21.5) return '20:00-21:30';
    if (hour >= 21.5 && hour < 23) return '21:30-23:00';
    return null;
  },
  
  getAvailableSlots(date) {
    const dayReservations = this.reservations.filter(r => r.date === date);
    const slotCounts = {};
    
    dayReservations.forEach(r => {
      const slotKey = this.findTimeSlot(r.time);
      if (slotKey) {
        slotCounts[slotKey] = (slotCounts[slotKey] || 0) + 1;
      }
    });
    
    const available = {};
    Object.keys(this.timeSlots).forEach(slot => {
      const booked = slotCounts[slot] || 0;
      available[slot] = {
        maxTables: this.timeSlots[slot].maxTables,
        available: this.timeSlots[slot].maxTables - booked,
        booked: booked
      };
    });
    
    return available;
  },
  
  getReservations() { return this.reservations; },
  getReservationById(id) { return this.reservations.find(r => r.id === id); },

  addContact(data) {
    const c = { id: uuidv4(), ...data, read: false, createdAt: new Date().toISOString() };
    this.contacts.push(c); return c;
  },
  getContacts() { return this.contacts; },

  addOrder(data) {
    const o = { id: uuidv4(), ...data, status: 'received', estimatedTime: '30-45 minutes', createdAt: new Date().toISOString() };
    this.orders.push(o); return o;
  },
  getOrders() { return this.orders; },
  getOrderById(id) { return this.orders.find(o => o.id === id); },
  
  addPhoto(data) {
    const p = { id: uuidv4(), ...data, createdAt: new Date().toISOString() };
    this.photos.push(p); return p;
  },
  getPhotos() { return this.photos.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)); },
  
  addRating(data) {
    const r = { id: uuidv4(), ...data, createdAt: new Date().toISOString() };
    this.ratings.push(r); return r;
  },
  getRatings() { return this.ratings.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)); },
  getRatingsByItem(itemId) { return this.ratings.filter(r => r.itemId === itemId); }
};

module.exports = store;
