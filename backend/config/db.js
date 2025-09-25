// config/db.js
const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.DB_URI;
  if (!uri) {
    console.error('DB_URI is not defined in environment variables');
    process.exit(1);
  }

  try {
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected');
  } catch (err) {
    console.error('Failed to connect to MongoDB:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;