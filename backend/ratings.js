const express = require('express');
const Rating = require('../models/Rating');
const Provider = require('../models/Provider');
const Order = require('../models/Order');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// Customer posts rating for completed order
router.post('/', auth, async (req,res)=>{
  try{
    if(req.user.role !== 'customer') return res.status(403).json({ error:'Only customers' });
    const { orderId, stars, comment } = req.body;
    const order = await Order.findById(orderId);
    if(!order) return res.status(404).json({ error:'Order not found' });
    if(order.status !== 'Completed') return res.status(400).json({ error:'Order not completed' });
    const providerId = order.providerId;
    const customer = await User.findOne({ username: req.user.username });

    const rating = await Rating.create({ orderId, providerId, customerId: customer._id, stars, comment });

    // update provider avg
    const provider = await Provider.findById(providerId);
    provider.ratingAvg = ((provider.ratingAvg * provider.ratingCount) + stars) / (provider.ratingCount + 1);
    provider.ratingCount = provider.ratingCount + 1;
    await provider.save();

    res.json(rating);
  }catch(e){ console.error(e); res.status(500).json({ error:'Server' }); }
});

// Get ratings for a provider
router.get('/provider/:id', async (req,res)=>{
  try{
    const list = await Rating.find({ providerId: req.params.id }).populate('customerId','username name');
    res.json(list);
  }catch(e){ res.status(500).json({ error:'Server' }); }
});

module.exports = router;
