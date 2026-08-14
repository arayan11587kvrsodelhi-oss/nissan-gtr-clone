const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const path = require('path');

dotenv.config();

const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const bookingRoutes = require('./routes/bookings');
const configRoutes = require('./routes/configurations');

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(express.json());
if (process.env.NODE_ENV !== 'production') {
  app.use(cors());
}

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/configurations', configRoutes);

// Health
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

// Serve frontend static files (if deployed together)
app.use(express.static(path.join(__dirname, '..')));

// Connect DB and start
connectDB()
  .then(() => {
    app.listen(PORT, () => console.log(`API server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error('Failed to start server', err);
    process.exit(1);
  });
