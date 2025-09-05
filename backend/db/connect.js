//db/connect.js
// This module connects to MongoDB using Mongoose with a URI from environment variables

require('dotenv').config();
const mongoose = require('mongoose');

module.exports = async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.warn('MONGODB_URI is not set in environment - skipping DB connect (file fallback enabled).');
    return Promise.resolve();
  }

  const options = {
    useNewUrlParser: true,
    useUnifiedTopology: true
  };

  return mongoose.connect(uri, options);
};
