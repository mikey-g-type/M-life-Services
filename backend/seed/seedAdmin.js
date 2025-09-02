require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

(async ()=>{
  try{
    await mongoose.connect(process.env.MONGO_URI);
    const username = process.env.ADMIN_USERNAME;
    const password = process.env.ADMIN_PASSWORD;
    const email = process.env.ADMIN_EMAIL;
    if(!username || !password) {
      console.log('Set ADMIN_USERNAME and ADMIN_PASSWORD in .env');
      process.exit(1);
    }
    const exists = await User.findOne({ username });
    if(exists) {
      console.log('Admin exists');
      process.exit(0);
    }
    const passwordHash = await bcrypt.hash(password, 10);
    await User.create({ name: 'Admin', username, email, passwordHash, role: 'admin' });
    console.log('Admin created');
    process.exit(0);
  }catch(e){ console.error(e); process.exit(1); }
})();
