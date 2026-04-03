const express = require('express');
const router  = express.Router();
const { body, validationResult } = require('express-validator');
const store = require('./store');

router.post('/', [
  body('name').trim().notEmpty().withMessage('Name required'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
  body('subject').trim().notEmpty().withMessage('Subject required'),
  body('message').trim().isLength({ min:10 }).withMessage('Message must be at least 10 characters'),
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ success:false, errors: errors.array().map(e => ({ field:e.path, message:e.msg })) });
  const c = store.addContact(req.body);
  res.status(201).json({ success:true, message:`Thanks ${req.body.name}! We'll reply to ${req.body.email} within 24 hours.`, data:{ id:c.id } });
});

router.get('/', (req, res) => res.json({ success:true, data: store.getContacts() }));
module.exports = router;
