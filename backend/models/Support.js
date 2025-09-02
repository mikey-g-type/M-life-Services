const mongoose = require('mongoose');

const supportSchema = new mongoose.Schema({
  orderId: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: true },
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  message: { type: String, required: true },
  status: { type: String, enum: ['Open','In Progress','Closed'], default: 'Open' },
}, { timestamps: true });

module.exports = mongoose.model('Support', supportSchema);
