const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

// Signup
router.post('/signup', async (req, res) => {
  try {
    const { name, username, email, password, role, services } = req.body;
    if(!username || !password || !role) return res.status(400).json({ message: 'Missing fields' });

    const exists = await User.findOne({ username });
    if(exists) return res.status(409).json({ message: 'Username exists' });

    const passwordHash = await bcrypt.hash(password, 10);
    const user = new User({ name, username, email, passwordHash, role, services: services || [] });
    await user.save();

    res.status(201).json({ message: 'User created' });
  } catch(err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Login
router.post('/login', async (req,res) => {
  try {
    const { username, password } = req.body;
    if(!username || !password) return res.status(400).json({ message: 'Missing fields' });

    const user = await User.findOne({ username });
    if(!user) return res.status(401).json({ message: 'Invalid credentials' });

    const ok = await bcrypt.compare(password, user.passwordHash);
    if(!ok) return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ username: user.username, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { name: user.name, username: user.username, email: user.email, role: user.role, services: user.services } });
  } catch(err){
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
