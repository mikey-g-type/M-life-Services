const express = require('express');
const Rating = require('../models/Rating');
const Order = require('../models/Order');
const router = express.Router();

// POST rating
router.post('/', async (req, res) => {
  try {
    const { orderId, stars, comment } = req.body;
    const customerId = req.user._id;

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ error: 'Order not found' });
    if (order.customerId.toString() !== customerId.toString()) {
      return res.status(403).json({ error: 'Not your order' });
    }
    if (order.hasRated) {
      return res.status(400).json({ error: 'Order already rated' });
    }

    const rating = new Rating({
      orderId,
      providerId: order.providerId,
      customerId,
      stars,
      comment
    });
    await rating.save();

    // ✅ Mark order as rated
    order.hasRated = true;
    await order.save();

    res.json({ message: 'Rating submitted', rating });
  } catch (err) {
    console.error("Error submitting rating:", err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
