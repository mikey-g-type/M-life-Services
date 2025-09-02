const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: String,
  username: { type: String, unique: true, required: true },
  email: { type: String, unique: true, required: true },
  passwordHash: String,
  role: { type: String, enum: ['customer','provider','admin'], default: 'customer' }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
