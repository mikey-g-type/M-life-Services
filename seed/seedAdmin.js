const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const User = require('../models/User');

// ✅ Load .env from backend/.env
dotenv.config({ path: path.join(__dirname, '..', '.env') });

// Debug check
console.log("Loaded MONGO_URI:", process.env.MONGO_URI);

async function seedAdmin() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("❌ MONGO_URI is not defined. Check your .env file.");
    }

    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("✅ Connected to MongoDB");

    const adminExists = await User.findOne({ role: 'admin' });

    if (!adminExists) {
      const admin = new User({
        name: 'Admin',
        email: 'admin@mlife.com',
        password: 'admin123', // ⚠️ In production, hash this with bcrypt
        role: 'admin',
      });
      await admin.save();
      console.log("✅ Admin user created successfully");
    } else {
      console.log("ℹ️ Admin already exists, skipping seeding");
    }

    mongoose.disconnect();
    console.log("🔌 Disconnected from MongoDB");
  } catch (err) {
    console.error("❌ Error during seeding:", err.message);
    mongoose.disconnect();
  }
}

seedAdmin();
