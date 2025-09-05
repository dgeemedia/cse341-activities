// scripts/encode-image.js
// run (node scripts/encode-image.js ../frontend/images/profile.jpg) to encode an image to base64 and store in user.json
// requires a user.json file in the same directory as this script
// overwrites/creates the "base64Image" property in user.json
// useful for preparing user.json for seeding to MongoDB

const fs = require('fs');
const path = require('path');

const imgPath = process.argv[2];
if (!imgPath) { console.error('Usage: node scripts/encode-image.js <path/to/image>'); process.exit(1); }

const abs = path.isAbsolute(imgPath) ? imgPath : path.join(process.cwd(), imgPath);
const buf = fs.readFileSync(abs);
const base64 = buf.toString('base64');

const userFile = path.join(process.cwd(), 'user.json');
const user = JSON.parse(fs.readFileSync(userFile, 'utf8'));
user.base64Image = base64;
fs.writeFileSync(userFile, JSON.stringify(user, null, 2), 'utf8');
console.log('user.json updated with new base64 image (length:', base64.length, ')');
