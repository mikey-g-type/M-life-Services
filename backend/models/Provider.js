const mongoose = require('mongoose');

const providerSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  businessName: String,
  phone: String,
  location: String,
  serviceType: { type: String, enum: ['Maid','Fumigation','Water','Gas'], required: true },
  bio: String,
  ratingAvg: { type: Number, default: 0 },
  ratingCount: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Provider', providerSchema);
