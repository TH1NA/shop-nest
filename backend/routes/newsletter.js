const router = require('express').Router();
const Newsletter = require('../models/Newsletter');

router.post('/subscribe', async (req, res, next) => {
  try {
    const email = String(req.body.email || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ message: 'Valid email is required' });
    await Newsletter.updateOne({ email }, { email }, { upsert: true });
    res.status(201).json({ message: 'Subscribed successfully' });
  } catch (error) { next(error); }
});

module.exports = router;
