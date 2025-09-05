// scripts/seed.js  
// run (node scripts/seed.js) to seed the MongoDB database with one Professional document from user.json
// requires a user.json file in the project root directory
// if no MONGODB_URI is set in .env, the script exits without error (no-op)
// if a document already exists in the "professionals" collection, it is replaced with the contents of user.json
// otherwise a new document is created
// useful for initial setup or resetting the database to match user.json

require('dotenv').config();
const connectDB = require('../db/connect');
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

const fallbackPath = path.join(process.cwd(), 'user.json');
const professionalSchema = new mongoose.Schema({}, { strict: false, collection: 'professionals' });

async function seed() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.warn('No MONGODB_URI set in .env — skipping DB seed.');
    return process.exit(0);
  }

  try {
    // connect using connectDB helper
    await connectDB();
    console.log('Connected to MongoDB for seeding.');

    // read file
    let data;
    try {
      data = JSON.parse(fs.readFileSync(fallbackPath, 'utf8'));
    } catch (err) {
      console.error('Failed to read or parse user.json for seeding:', err.message);
      return process.exit(1);
    }

    // get model safely
    const Professional = mongoose.models.Professional || mongoose.model('Professional', professionalSchema);

    // If a document exists, replace it; otherwise insert new
    const existing = await Professional.findOne().lean();
    if (existing && existing._id) {
      await Professional.replaceOne({ _id: existing._id }, data, { upsert: true });
      console.log('Existing professional document replaced with user.json contents.');
    } else {
      await Professional.create(data);
      console.log('Seeded one Professional document from user.json');
    }

    // Success
    await mongoose.disconnect();
    return process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err && err.message ? err.message : err);
    try { await mongoose.disconnect(); } catch (_) {}
    return process.exit(1);
  }
}

seed();
