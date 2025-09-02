const express = require('express');
const Complaint = require('../models/Complaint');
const Order = require('../models/Order');
const Provider = require('../models/Provider');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// Customer creates complaint
router.post('/', auth, async (req,res)=>{
  try{
    if(req.user.role !== 'customer') return res.status(403).json({ error:'Only customers' });
    const { orderId, message } = req.body;
    const order = await Order.findById(orderId);
    if(!order) return res.status(404).json({ error:'Order not found' });
    const providerId = order.providerId;
    const customer = await User.findOne({ username: req.user.username });
    const complaint = await Complaint.create({ orderId, providerId, customerId: customer._id, message });
    res.json(complaint);
  }catch(e){ console.error(e); res.status(500).json({ error:'Server' }); }
});

// Provider gets complaints about them
router.get('/mine', auth, async (req,res)=>{
  try{
    if(req.user.role !== 'provider') return res.status(403).json({ error:'Only providers' });
    const user = await User.findOne({ username: req.user.username });
    const provider = await Provider.findOne({ userId: user._id });
    if(!provider) return res.json([]);
    const list = await Complaint.find({ providerId: provider._id }).populate('customerId','username name');
    res.json(list);
  }catch(e){ res.status(500).json({ error:'Server' }); }
});

// Mark complaint resolved (provider or admin)
router.patch('/:id', auth, async (req,res)=>{
  try{
    const complaint = await Complaint.findById(req.params.id);
    if(!complaint) return res.status(404).json({ error:'Not found' });
    // for simplicity: allow provider or admin
    complaint.status = req.body.status || complaint.status;
    await complaint.save();
    res.json(complaint);
  }catch(e){ res.status(500).json({ error:'Server' }); }
});

module.exports = router;
