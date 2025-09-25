// routes/upload.js
const express = require('express');
const router = express.Router();
const multer = require('multer');
const csv = require('csv-parser');
const fs = require('fs');
const path = require('path');

const Agent = require('../models/Agent');
const Lead = require('../models/Lead'); // you'll need a Lead model

const upload = multer({ dest: 'uploads/' });

// POST /api/upload
router.post('/', upload.single('file'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' });
  }

  const leads = [];
  const filePath = path.join(__dirname, '..', req.file.path);

  try {
    // read CSV
    fs.createReadStream(filePath)
      .pipe(csv())
      .on('data', (row) => {
        if (row.name && row.email) {
          leads.push({ name: row.name, email: row.email || null });
        }
      })
      .on('end', async () => {
        // delete temp file
        fs.unlinkSync(filePath);

        if (leads.length === 0) {
          return res.status(400).json({ message: 'CSV empty or invalid' });
        }

        // fetch agents
        const agents = await Agent.find({ isActive: true });
        if (agents.length === 0) {
          return res.status(400).json({ message: 'No active agents found' });
        }

        // assign leads round-robin
        const distributed = [];
        for (let i = 0; i < leads.length; i++) {
          const assignedTo = agents[i % agents.length];
          const lead = new Lead({
            name: leads[i].name,
            email: leads[i].email,
            assignedTo: assignedTo._id,
          });
          await lead.save();
          distributed.push({
            name: lead.name,
            email: lead.email,
            assignedTo: { _id: assignedTo._id, name: assignedTo.name },
          });
        }

        return res.json({
          message: 'Upload successful!',
          leads: distributed,
        });
      });
  } catch (err) {
    console.error('upload error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;