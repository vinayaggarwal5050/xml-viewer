// === backend/app.js ===
const express = require('express');
const multer = require('multer');
const fs = require('fs');
const xml2js = require('xml2js');
const cors = require('cors');
const path = require('path');

const app = express();
const upload = multer({ dest: 'uploads/' });
app.use(cors());

app.get('/', (req, res)=> {
  res.json({
    success: "true",
    status: "Working"
  })
})

app.post('/upload', upload.single('xmlfile'), (req, res) => {
  const xmlData = fs.readFileSync(req.file.path, 'utf-8');
  xml2js.parseString(xmlData, { explicitArray: false }, (err, result) => {
    fs.unlinkSync(req.file.path);
    if (err) return res.status(400).json({ error: 'Invalid XML' });

    try {
      const form = result?.Signature?.Object?.FORM || {};
      const sections = {};

      for (const key in form) {
        sections[key] = form[key];
      }

      return res.json({ sections });
    } catch (e) {
      return res.status(500).json({ error: 'Malformed XML structure' });
    }
  });
});

app.listen(4000, () => {
  console.log('Backend running on http://localhost:4000');
});