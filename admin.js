const express = require('express');
const router  = express.Router();
const store = require('./store');

function auth(req, res, next) {
  const token = req.headers['x-admin-token'] || req.query.token;
  if (token !== (process.env.ADMIN_TOKEN || 'lamaison-admin-2025'))
    return res.status(401).json({ success:false, message:'Unauthorized' });
  next();
}

router.get('/stats', auth, (req, res) => {
  const reservations = store.getReservations();
  const orders       = store.getOrders();
  const contacts     = store.getContacts();
  const totalRevenue = orders.reduce((s,o) => s+o.total, 0);
  const itemFreq = {};
  orders.forEach(o => o.items.forEach(i => { itemFreq[i.name] = (itemFreq[i.name]||0)+i.quantity; }));
  const topItems = Object.entries(itemFreq).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([name,count])=>({name,count}));
  const today = new Date();
  const last7 = Array.from({length:7},(_,i)=>{ const d=new Date(today); d.setDate(d.getDate()-i); return d.toISOString().split('T')[0]; }).reverse();
  res.json({ success:true, data:{
    summary:{ totalReservations:reservations.length, totalOrders:orders.length, totalContacts:contacts.length, totalRevenue:parseFloat(totalRevenue.toFixed(2)), totalGuests:reservations.reduce((s,r)=>s+r.guests,0), unreadContacts:contacts.filter(c=>!c.read).length, deliveryOrders:orders.filter(o=>o.orderType==='delivery').length, pickupOrders:orders.filter(o=>o.orderType==='pickup').length },
    topItems,
    reservationsByDay: last7.map(date=>({ date, count:reservations.filter(r=>r.date===date).length })),
    recentOrders:       orders.slice(-5).reverse(),
    recentReservations: reservations.slice(-5).reverse()
  }});
});

router.get('/reservations', auth, (req, res) => res.json({ success:true, total:store.getReservations().length, data:store.getReservations().slice().reverse() }));
router.get('/orders',       auth, (req, res) => res.json({ success:true, total:store.getOrders().length, data:store.getOrders().slice().reverse() }));
router.get('/contacts',     auth, (req, res) => {
  const all = store.getContacts().slice().reverse();
  all.forEach(c=>c.read=true);
  res.json({ success:true, total:all.length, data:all });
});
router.patch('/orders/:id/status', auth, (req, res) => {
  const o = store.getOrderById(req.params.id);
  if (!o) return res.status(404).json({ success:false, message:'Not found' });
  o.status = req.body.status;
  res.json({ success:true, data:o });
});

module.exports = router;
