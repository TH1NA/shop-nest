const router = require('express').Router();
const Order = require('../models/Order');
const Product = require('../models/Product');
const { optionalAuth, protect, admin } = require('../middleware/auth');

router.post('/', optionalAuth, async (req, res, next) => {
  try {
    const { items, shippingAddress } = req.body;
    if (!Array.isArray(items) || !items.length) return res.status(400).json({ message: 'Order items are required' });
    if (!shippingAddress) return res.status(400).json({ message: 'Shipping address is required' });

    const populated = [];
    for (const item of items) {
      const product = await Product.findOne({ _id: item.product || item.id, active: true });
      if (!product) return res.status(400).json({ message: 'One or more products are unavailable' });
      const quantity = Number(item.quantity);
      if (!Number.isInteger(quantity) || quantity < 1) return res.status(400).json({ message: 'Invalid quantity' });
      populated.push({ product: product._id, name: product.name, price: product.price, quantity });
    }
    const totalAmount = populated.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const order = await Order.create({
      user: req.user?._id,
      guest: req.user ? undefined : { name: shippingAddress.name, email: shippingAddress.email },
      items: populated,
      shippingAddress,
      totalAmount,
      paymentMethod: req.body.paymentMethod || 'cash_on_delivery'
    });
    res.status(201).json(order);
  } catch (error) { next(error); }
});

router.get('/mine', protect, async (req, res, next) => {
  try { res.json(await Order.find({ user: req.user._id }).sort({ createdAt: -1 })); } catch (error) { next(error); }
});

router.get('/', protect, admin, async (req, res, next) => {
  try { res.json(await Order.find().populate('user', 'name email').sort({ createdAt: -1 })); } catch (error) { next(error); }
});

router.patch('/:id/status', protect, admin, async (req, res, next) => {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true });
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (error) { next(error); }
});

module.exports = router;
