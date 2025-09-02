const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');

// Load routes
const orderRoutes = require('./routes/orders');
const ratingRoutes = require('./routes/ratings');
const supportRoutes = require('./routes/support');

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Simple JWT auth middleware
function auth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: 'Missing token' });
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid token' });
  }
}

// Routes
app.use('/api/orders', auth, orderRoutes);
app.use('/api/ratings', auth, ratingRoutes);
app.use('/api/support', auth, supportRoutes);

// Connect DB & start
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost/mlife', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(()=>{
  console.log("MongoDB connected");
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, ()=> console.log(`Server running on http://localhost:${PORT}`));
}).catch(err=>console.error(err));
