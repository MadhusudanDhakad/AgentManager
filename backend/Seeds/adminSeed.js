// seeds/adminSeed.js
/**
 * Run this file manually to create a seeded admin user.
 * Usage:
 * 1. set your .env in backend (DB_URI, JWT_SECRET)
 * 2. node seeds/adminSeed.js
 *
 * NOTE: This file expects an Admin model to exist at ../models/Admin.js.
 * We'll create the model in Step 2, but keeping this seed file here
 * so you can run it after Step 2 is finished.
 */

require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const connectDB = require('../config/db');
// Change this to match the Admin model once created
const Admin = require('../models/Admin');

const seed = async () => {
  try {
    await connectDB();

    const email = 'msddhakad444@gmail.com';
    const existing = await Admin.findOne({ email });
    if (existing) {
      console.log('Admin already exists:', email);
      process.exit(0);
    }

    const password = 'Msd@123'; // change this after first login
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);

    const admin = new Admin({ email, password: hashed });
    await admin.save();

    console.log('Seeded admin:', { email, password });
    process.exit(0);
  } catch (err) {
    console.error('Seed error', err);
    process.exit(1);
  }
};

seed();