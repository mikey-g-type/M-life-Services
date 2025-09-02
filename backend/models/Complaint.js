const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema({
  orderId: { type: mongoose.Schema.Types.ObjectId, ref: 'Order' },
  providerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Provider' },
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  message: String,
  status: { type: String, enum: ['Open','Resolved'], default: 'Open' }
}, { timestamps: true });

module.exports = mongoose.model('Complaint', complaintSchema);
