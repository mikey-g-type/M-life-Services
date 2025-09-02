const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema({
  customer: { type: String, required: true }, // username or user id
  service: { type: String, required: true },
  area: { type: String },
  dateTime: { type: Date, required: true },
  status: { type: String, enum: ['Pending','Accepted','In Progress','Completed','Cancelled'], default: 'Pending' },
  assignedProvider: { type: String, default: '' }, // provider username
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

requestSchema.pre('save', function(next){
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Request', requestSchema);
