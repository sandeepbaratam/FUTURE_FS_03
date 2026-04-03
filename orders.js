const express = require('express');
const router  = express.Router();
const { body, validationResult } = require('express-validator');
const store = require('./store');

router.post('/', [
  body('customerName').trim().notEmpty().withMessage('Name required'),
  body('customerEmail').isEmail().normalizeEmail().withMessage('Valid email required'),
  body('customerPhone').trim().notEmpty().withMessage('Phone required'),
  body('items').isArray({ min:1 }).withMessage('At least one item required'),
  body('orderType').isIn(['delivery','pickup']).withMessage('Must be delivery or pickup'),
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ success:false, errors: errors.array().map(e => ({ field:e.path, message:e.msg })) });

  const { customerName, customerEmail, customerPhone, items, orderType, address, specialInstructions } = req.body;
  const total = items.reduce((s, i) => s + (i.price * i.quantity), 0);
  const o = store.addOrder({ customerName, customerEmail, customerPhone, items, orderType, address:address||'', specialInstructions:specialInstructions||'', total:parseFloat(total.toFixed(2)) });

  // Emit real-time notification
  const io = req.app.get('io');
  if (io) {
    io.emit('new-order', o);
  }

  res.status(201).json({
    success:true,
    message:`Order #${o.id.slice(0,8).toUpperCase()} placed! Estimated time: ${o.estimatedTime}.`,
    data:{ orderId:o.id, orderNumber:o.id.slice(0,8).toUpperCase(), total:o.total, status:o.status, estimatedTime:o.estimatedTime }
  });
});

router.get('/',    (req, res) => res.json({ success:true, data: store.getOrders() }));
router.get('/:id', (req, res) => {
  const o = store.getOrderById(req.params.id);
  if (!o) return res.status(404).json({ success:false, message:'Order not found' });
  res.json({ success:true, data:o });
});
module.exports = router;
