// controllers/professional.js
// This controller handles fetching the professional JSON data from MongoDB or a fallback file

const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');

// Schema (simple, matches frontend)
const professionalSchema = new mongoose.Schema({
  professionalName: String,
  base64Image: String,
  nameLink: {
    firstName: String,
    url: String
  },
  primaryDescription: String,
  workDescription1: String,
  workDescription2: String,
  linkTitleText: String,
  linkedInLink: {
    text: String,
    link: String
  },
  githubLink: {
    text: String,
    link: String
  },
  contactText: String
}, { collection: 'professionals', strict: false });

let ProfessionalModel;
try {
  ProfessionalModel = mongoose.model('Professional');
} catch (e) {
  ProfessionalModel = mongoose.model('Professional', professionalSchema);
}

// fallback path uses project root user.json
const fallbackPath = path.join(process.cwd(), 'user.json');

async function getProfessional(req, res) {
  const mongooseState = mongoose.connection.readyState; // 1 = connected

  if (mongooseState === 1) {
    try {
      const doc = await ProfessionalModel.findOne().lean();
      if (doc) return res.json(doc);
      // if no doc found, fall through to file fallback
    } catch (err) {
      console.warn('DB read error:', err.message);
      // fall through to file fallback
    }
  }

  // File fallback
  try {
    const raw = fs.readFileSync(fallbackPath, 'utf8');
    const data = JSON.parse(raw);
    return res.json(data);
  } catch (err) {
    console.error('Failed to read fallback user.json:', err.message);
    return res.status(500).json({ error: 'Unable to fetch professional data' });
  }
}

module.exports = { getProfessional };
