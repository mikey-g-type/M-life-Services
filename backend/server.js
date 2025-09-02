require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const morgan = require('morgan');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const providerRoutes = require('./routes/providers');
const orderRoutes = require('./routes/orders');
const ratingRoutes = require('./routes/ratings');
const supportRoutes = require('./routes/support');

const app = express();
app.use(express.json());
app.use(morgan('dev'));
app.use(cors({
  origin: true,
  credentials: true
}));

app.get('/', (req,res)=>res.json({ ok:true }));

app.use('/api/auth', authRoutes);
app.use('/api/providers', providerRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/ratings', ratingRoutes);
app.use('/api/support', supportRoutes);

// global error
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Server error' });
});

const PORT = process.env.PORT || 3000;
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser:true, useUnifiedTopology:true })
  .then(()=> app.listen(PORT, ()=> console.log(`API listening on ${PORT}`)))
  .catch(err => console.error('Mongo connect error', err));
