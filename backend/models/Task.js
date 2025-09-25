// models/Task.js
const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
  firstName: { type: String, required: true, trim: true },
  phone: { type: String, required: true, trim: true },
  notes: { type: String, trim: true },

  agent: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Agent',
    required: true,
  },

  uploadedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Task', TaskSchema);