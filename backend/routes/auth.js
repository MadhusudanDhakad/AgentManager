// routes/auth.js
const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const Admin = require('../models/Admin');

// POST /api/auth/login
// body: { email, password }
router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    try {
      const admin = await Admin.findOne({ email: email.toLowerCase().trim() });
      if (!admin) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const isMatch = await bcrypt.compare(password, admin.password);
      if (!isMatch) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      // payload: minimal info to identify the admin
      const payload = { adminId: admin._id, email: admin.email };

      const token = jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: '8h', // adjust as needed
      });

      return res.json({ token, admin: { id: admin._id, email: admin.email } });
    } catch (err) {
      console.error('Login error', err);
      return res.status(500).json({ message: 'Server error' });
    }
  }
);

module.exports = router;