const express = require('express');
const Lead = require('../models/Lead');
const protect = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/my-leads', protect, async (req, res) => {
  try {
    if (req.user.role !== 'agent') {
      return res.status(403).json({ message: 'Access denied: Agents only' });
    }
    const leads = await Lead.find({ assignedTo: req.user._id }).populate('assignedTo', 'name email');
    res.json(leads);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;