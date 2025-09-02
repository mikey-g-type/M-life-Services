const express = require('express');
const Provider = require('../models/Provider');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// Public: get providers by service type
router.get('/:serviceType', async (req,res)=>{
  try{
    const type = req.params.serviceType;
    const providers = await Provider.find({ serviceType: type }).populate('userId','username name');
    res.json(providers);
  }catch(e){ res.status(500).json({ error:'Server' }); }
});

// Provider creates/updates their profile (protected)
router.post('/me', auth, async (req,res)=>{
  try{
    const user = await User.findOne({ username: req.user.username });
    if(!user) return res.status(404).json({ error:'User not found' });
    const payload = {
      userId: user._id,
      businessName: req.body.businessName,
      phone: req.body.phone,
      location: req.body.location,
      serviceType: req.body.serviceType,
      bio: req.body.bio
    };
    let provider = await Provider.findOne({ userId: user._id });
    if(provider) {
      provider.set(payload);
      await provider.save();
    } else {
      provider = await Provider.create(payload);
    }
    res.json(provider);
  }catch(e){ console.error(e); res.status(500).json({ error:'Server' }); }
});

// Provider fetch own profile
router.get('/me', auth, async (req,res)=>{
  try{
    const user = await User.findOne({ username: req.user.username });
    const provider = await Provider.findOne({ userId: user._id });
    res.json(provider);
  }catch(e){ res.status(500).json({ error:'Server' }); }
});

module.exports = router;
