const express = require('express');
const router  = express.Router();
const { body, validationResult } = require('express-validator');
const store = require('./store');

const validate = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email required').normalizeEmail(),
  body('phone').trim().notEmpty().withMessage('Phone is required'),
  body('date').notEmpty().isISO8601().withMessage('Valid date required'),
  body('time').notEmpty().withMessage('Time is required'),
  body('guests').isInt({ min:1, max:20 }).withMessage('Guests must be 1–20'),
];

router.post('/', validate, (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ success:false, errors: errors.array().map(e => ({ field:e.path, message:e.msg })) });

  const { name, email, phone, date, time, guests, specialRequests } = req.body;
  const conflict = store.getReservations().filter(r => r.date===date && r.time===time);
  if (conflict.length >= 10)
    return res.status(409).json({ success:false, message:'No tables available at that time. Please choose another slot.' });

  const r = store.addReservation({ name, email, phone, date, time, guests:parseInt(guests), specialRequests:specialRequests||'' });
  
  // Emit real-time notification
  const io = req.app.get('io');
  if (io) {
    io.emit('new-reservation', r);
  }
  
  res.status(201).json({
    success:true,
    message:`Confirmed! See you on ${date} at ${time}. Code: ${r.id.slice(0,8).toUpperCase()}`,
    data:{ id:r.id, confirmationCode:r.id.slice(0,8).toUpperCase(), name:r.name, date:r.date, time:r.time, guests:r.guests }
  });
});

router.get('/slots/:date', (req, res) => {
  const date = req.params.date;
  const availableSlots = store.getAvailableSlots(date);
  res.json({ success: true, data: availableSlots });
});

router.get('/', (req, res) => res.json({ success:true, data: store.getReservations() }));
module.exports = router;
