const express = require('express');
const Order = require('../models/Order');
const router = express.Router();

// GET my orders
router.get('/mine', async (req, res) => {
  try {
    const userId = req.user._id; // from auth middleware
    const orders = await Order.find({ customerId: userId })
      .populate({ path: 'providerId', populate: { path: 'userId', select: 'username' } })
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error("Error fetching orders:", err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
