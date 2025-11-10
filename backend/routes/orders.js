const express = require('express');
const Order = require('../models/Order');
const Product = require('../models/Product');
const { requireAuth, requireAdmin } = require('../middleware/auth');

const router = express.Router();

// create order
router.post('/', requireAuth, async (req, res) => {
  try {
    const { items, shippingAddress } = req.body;
    if (!items || !Array.isArray(items) || items.length === 0) return res.status(400).json({ error: 'No items' });

    // calculate total and store snapshot of product info
    const productIds = items.map(i => i.product);
    const products = await Product.find({ _id: { $in: productIds } });

    const itemsWithSnapshot = items.map(it => {
      const prod = products.find(p => p._id.toString() === it.product);
      return {
        product: prod._id,
        title: prod.title,
        price: prod.price,
        qty: it.qty
      };
    });

    const total = itemsWithSnapshot.reduce((s, it) => s + (it.price * it.qty), 0);

    const order = await Order.create({
      user: req.user._id,
      items: itemsWithSnapshot,
      total,
      shippingAddress,
      status: 'paid' // we set as paid for mock
    });

    res.json({ order });
  } catch (err) {
    console.error(err); res.status(500).json({ error: 'Server error' });
  }
});

// get user orders
router.get('/', requireAuth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).populate('items.product').sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error(err); res.status(500).json({ error: 'Server error' });
  }
});

// admin list all
router.get('/all', requireAuth, requireAdmin, async (req, res) => {
  try {
    const orders = await Order.find().populate('user').sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error(err); res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
