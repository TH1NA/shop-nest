const jwt = require('jsonwebtoken');
const User = require('../models/User');

async function optionalAuth(req, res, next) {
  const token = req.headers.authorization?.startsWith('Bearer ') ? req.headers.authorization.split(' ')[1] : null;
  if (!token) return next();
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(payload.id);
  } catch (_) {}
  next();
}

async function protect(req, res, next) {
  await optionalAuth(req, res, () => {
    if (!req.user) return res.status(401).json({ message: 'Authentication required' });
    next();
  });
}

function admin(req, res, next) {
  if (req.user?.role !== 'admin') return res.status(403).json({ message: 'Administrator access required' });
  next();
}

module.exports = { optionalAuth, protect, admin };
