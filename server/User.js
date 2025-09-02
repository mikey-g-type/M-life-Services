const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String },
  username: { type: String, unique: true, required: true },
  email: { type: String },
  passwordHash: { type: String }, // store hashed password
  role: { type: String, enum: ['customer','provider','admin'], required: true },
  services: { type: [String], default: [] }, // provider services
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
