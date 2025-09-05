require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./db/connect');

const professionalRoutes = require('./routes/professional');

const app = express();
const PORT = process.env.PORT || 8080;

// middleware
app.use(cors());
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true }));

// connect to MongoDB (non-blocking; connectDB resolves even if no URI so server can still run)
connectDB()
  .then(() => console.log('MongoDB connection attempted'))
  .catch((err) => console.warn('MongoDB connect warning:', err.message));

// routes
app.use('/professional', professionalRoutes);

app.get('/', (req, res) => {
  res.send('Backend API is up. Try GET /professional');
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
