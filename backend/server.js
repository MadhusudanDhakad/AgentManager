// server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const auth = require('./middleware/authMiddleware'); 
const uploadRoutes = require('./routes/upload');
const leadRoutes = require('./routes/leadRoutes');
const router = express.Router();
const app = express();

router.get('api/protected', auth, (req, res) => {
  res.json({ message: 'You are authorized', admin: req.admin });
});

// middleware
app.use(cors());
app.use(express.json());

// connect to MongoDB
connectDB();

// simple root route
app.get('/', (req, res) => {
  res.json({ message: 'MERN backend running' });
});

// placeholder for routes (we'll add real routes in later steps)
app.use('/api/auth', require('./routes/auth'));
app.use('/api/agents', require('./routes/agents'));
app.use('/api/tasks', require('./routes/tasks'));
app.use('/api/upload', uploadRoutes);
// app.use('/api/leads', leadRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
