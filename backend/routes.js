const express = require('express');
const Order = require('../models/Order');
const Provider = require('../models/Provider');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// Customer creates order
router.post('/', auth, async (req,res)=>{
  try{
    if(req.user.role !== 'customer') return res.status(403).json({ error:'Only customers' });
    const { providerId, notes, scheduledAt } = req.body;
    const customer = await User.findOne({ username: req.user.username });
    const provider = await Provider.findById(providerId);
    if(!provider) return res.status(404).json({ error:'Provider not found' });
    const order = await Order.create({
      customerId: customer._id,
      providerId: provider._id,
      notes,
      scheduledAt: scheduledAt ? new Date(scheduledAt) : undefined
    });
    res.json(order);
  }catch(e){ console.error(e); res.status(500).json({ error:'Server' }); }
});

// Customer: get their orders
router.get('/mine', auth, async (req,res)=>{
  try{
    const user = await User.findOne({ username: req.user.username });
    const orders = await Order.find({ customerId: user._id }).populate('providerId');
    res.json(orders);
  }catch(e){ res.status(500).json({ error:'Server' }); }
});

// Provider: incoming orders
router.get('/incoming', auth, async (req,res)=>{
  try{
    if(req.user.role !== 'provider') return res.status(403).json({ error:'Only providers' });
    const user = await User.findOne({ username: req.user.username });
    const provider = await Provider.findOne({ userId: user._id });
    if(!provider) return res.json([]);
    const orders = await Order.find({ providerId: provider._id }).populate('customerId');
    res.json(orders);
  }catch(e){ res.status(500).json({ error:'Server' }); }
});

// Update status (provider)
router.patch('/:id/status', auth, async (req,res)=>{
  try{
    const order = await Order.findById(req.params.id);
    if(!order) return res.status(404).json({ error:'Not found' });

    // allow provider to update
    if(req.user.role === 'provider'){
      const user = await User.findOne({ username: req.user.username });
      const provider = await Provider.findOne({ userId: user._id });
      if(!provider || provider._id.toString() !== order.providerId.toString()) return res.status(403).json({ error:'Not authorized' });
      order.status = req.body.status || order.status;
      await order.save();
      return res.json(order);
    }

    // allow customer to cancel
    if(req.user.role === 'customer'){
      const user = await User.findOne({ username: req.user.username });
      if(order.customerId.toString() !== user._id.toString()) return res.status(403).json({ error:'Not authorized' });
      if(req.body.status === 'Cancelled') {
        order.status = 'Cancelled';
        await order.save();
        return res.json(order);
      }
      return res.status(400).json({ error:'Invalid action' });
    }

    res.status(403).json({ error:'Not authorized' });
  }catch(e){ console.error(e); res.status(500).json({ error:'Server' }); }
});

module.exports = router;
