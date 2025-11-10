const express = require('express');
const Product = require('../models/Product');
const { requireAuth, requireAdmin } = require('../middleware/auth');

const router = express.Router();

// list with simple pagination and search
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 20, q } = req.query;
    const filter = q ? { $text: { $search: q } } : {};
    const products = await Product.find(filter)
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .sort({ createdAt: -1 });
    const total = await Product.countDocuments(filter);
    res.json({ items: products, total });
  } catch (err) {
    console.error(err); res.status(500).json({ error: 'Server error' });
  }
});

// detail
router.get('/:id', async (req, res) => {
  try {
    const p = await Product.findById(req.params.id);
    if (!p) return res.status(404).json({ error: 'Not found' });
    res.json(p);
  } catch (err) {
    console.error(err); res.status(500).json({ error: 'Server error' });
  }
});

// admin create
router.post('/', requireAuth, requireAdmin, async (req, res) => {
  try {
    const { title, slug, description, price, images, stock, category } = req.body;
    const p = await Product.create({ title, slug, description, price, images, stock, category });
    res.json(p);
  } catch (err) {
    console.error(err); res.status(500).json({ error: 'Server error' });
  }
});

// admin update
router.put('/:id', requireAuth, requireAdmin, async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    console.error(err); res.status(500).json({ error: 'Server error' });
  }
});

// admin delete
router.delete('/:id', requireAuth, requireAdmin, async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    console.error(err); res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
