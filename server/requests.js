const express = require('express');
const Request = require('../models/Request');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// Create request (customer)
router.post('/', auth, async (req, res) => {
  try {
    const { service, area, dateTime } = req.body;
    const customer = req.user.username;
    if(!service || !dateTime) return res.status(400).json({ message: 'Missing fields' });
    const reqDoc = new Request({ customer, service, area, dateTime, status:'Pending' });
    await reqDoc.save();

    // emit event
    const emit = req.app.get('emitRequestUpdate');
    if(emit) emit(reqDoc);

    res.status(201).json(reqDoc);
  } catch(err){
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Providers: get pending requests for services they offer
router.get('/for-provider', auth, async (req,res) => {
  try {
    if(req.user.role !== 'provider') return res.status(403).json({ message: 'Forbidden' });
    // find provider user with services
    const provider = await User.findOne({ username: req.user.username });
    const services = provider.services || [];
    const requests = await Request.find({ service: { $in: services }, status: 'Pending' }).sort('-createdAt');
    res.json(requests);
  } catch(err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
});

// Accept request (provider)
router.post('/:id/accept', auth, async (req,res) => {
  try {
    if(req.user.role !== 'provider') return res.status(403).json({ message: 'Forbidden' });
    const id = req.params.id;
    const reqDoc = await Request.findById(id);
    if(!reqDoc) return res.status(404).json({ message: 'Not found' });
    if(reqDoc.status !== 'Pending') return res.status(400).json({ message: 'Not pending' });

    reqDoc.status = 'Accepted';
    reqDoc.assignedProvider = req.user.username;
    await reqDoc.save();

    // emit update
    const emit = req.app.get('emitRequestUpdate');
    if(emit) emit(reqDoc);

    res.json(reqDoc);
  } catch(err){ console.error(err); res.status(500).json({ message: 'Server error' }); }
});

// Provider marks in-progress/completed
router.post('/:id/status', auth, async (req,res) => {
  try {
    if(req.user.role !== 'provider') return res.status(403).json({ message: 'Forbidden' });
    const { status } = req.body; // 'In Progress' or 'Completed'
    const id = req.params.id;
    const reqDoc = await Request.findById(id);
    if(!reqDoc) return res.status(404).json({ message: 'Not found' });
    if(reqDoc.assignedProvider !== req.user.username) return res.status(403).json({ message: 'Not assigned' });

    if(!['In Progress','Completed'].includes(status)) return res.status(400).json({ message: 'Invalid status' });
    reqDoc.status = status;
    await reqDoc.save();

    const emit = req.app.get('emitRequestUpdate');
    if(emit) emit(reqDoc);

    res.json(reqDoc);
  } catch(err){ console.error(err); res.status(500).json({ message: 'Server error' }); }
});

// Customer: get own requests
router.get('/my', auth, async (req,res) => {
  try {
    const requests = await Request.find({ customer: req.user.username }).sort('-createdAt');
    res.json(requests);
  } catch(err){ console.error(err); res.status(500).json({ message: 'Server error' }); }
});

// Customer cancels own request (if Pending)
router.post('/:id/cancel', auth, async (req,res) => {
  try {
    const id = req.params.id;
    const reqDoc = await Request.findById(id);
    if(!reqDoc) return res.status(404).json({ message: 'Not found' });
    if(reqDoc.customer !== req.user.username) return res.status(403).json({ message: 'Forbidden' });
    if(reqDoc.status !== 'Pending') return res.status(400).json({ message: 'Cannot cancel' });

    reqDoc.status = 'Cancelled';
    await reqDoc.save();

    const emit = req.app.get('emitRequestUpdate');
    if(emit) emit(reqDoc);

    res.json(reqDoc);
  } catch(err){ console.error(err); res.status(500).json({ message: 'Server error' }); }
});

module.exports = router;
