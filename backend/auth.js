const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'change_this';

// Signup
router.post('/signup', async (req,res)=>{
  try{
    const { name, username, email, password, role } = req.body;
    if(!username || !email || !password) return res.status(400).json({ error:'Missing fields' });
    const existing = await User.findOne({ $or: [{username},{email}] });
    if(existing) return res.status(400).json({ error:'User exists' });
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, username, email, passwordHash, role: role || 'customer' });
    const token = jwt.sign({ id: user._id, role: user.role, username: user.username }, JWT_SECRET, { expiresIn:'7d' });
    res.json({ token, user: { username: user.username, role: user.role, name: user.name } });
  }catch(err){ console.error(err); res.status(500).json({ error:'Server' }); }
});

// Login
router.post('/login', async (req,res)=>{
  try{
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if(!user) return res.status(400).json({ error:'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.passwordHash);
    if(!ok) return res.status(400).json({ error:'Invalid credentials' });
    const token = jwt.sign({ id: user._id, role: user.role, username: user.username }, JWT_SECRET, { expiresIn:'7d' });
    res.json({ token, user: { username: user.username, role: user.role, name: user.name } });
  }catch(err){ console.error(err); res.status(500).json({ error:'Server' }); }
});

module.exports = router;
