const express = require('express');
const Support = require('../models/Support');
const Order = require('../models/Order');
const router = express.Router();

// POST support complaint
router.post('/', async (req, res) => {
  try {
    const { orderId, message } = req.body;
    const customerId = req.user._id;

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ error: 'Order not found' });
    if (order.customerId.toString() !== customerId.toString()) {
      return res.status(403).json({ error: 'Not your order' });
    }

    const complaint = new Support({ orderId, customerId, message });
    await complaint.save();

    res.json({ message: 'Complaint submitted', complaint });
  } catch (err) {
    console.error("Error submitting complaint:", err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
