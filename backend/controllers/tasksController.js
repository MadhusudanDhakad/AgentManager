// controllers/tasksController.js
const { parseFile } = require('../utils/fileParser');
const Agent = require('../models/Agent');
const Task = require('../models/Task');

/**
 * Upload and distribute tasks among 5 agents
 * POST /api/tasks/upload
 */
exports.uploadTasks = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

    const rows = await parseFile(req.file.buffer, req.file.originalname);

    if (!rows.length) return res.status(400).json({ message: 'Empty file' });

    // Validate required fields
    const validRows = rows.filter(
      (r) => r.FirstName && r.Phone
    );

    if (!validRows.length) {
      return res.status(400).json({ message: 'No valid records found (FirstName & Phone required)' });
    }

    // Get agents (limit to 5)
    const agents = await Agent.find({ isActive: true }).limit(5);
    if (!agents.length) {
      return res.status(400).json({ message: 'No agents available to assign tasks' });
    }

    // Round-robin distribution among 5 agents
    const tasksToInsert = validRows.map((row, index) => {
      const agent = agents[index % agents.length];
      return {
        firstName: row.FirstName,
        phone: row.Phone,
        notes: row.Notes || '',
        agent: agent._id,
      };
    });

    const tasks = await Task.insertMany(tasksToInsert);

    res.status(201).json({ message: 'Tasks uploaded & distributed', count: tasks.length });
  } catch (err) {
    console.error('uploadTasks error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * Fetch tasks by agent
 * GET /api/tasks/agent/:agentId
 */
exports.getTasksByAgent = async (req, res) => {
  try {
    const tasks = await Task.find({ agent: req.params.agentId })
      .populate('agent', 'name email')
      .sort({ uploadedAt: -1 });

    res.json({ tasks });
  } catch (err) {
    console.error('getTasksByAgent error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * Fetch all tasks (admin view)
 * GET /api/tasks
 */
exports.getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find()
      .populate('agent', 'name email')
      .sort({ uploadedAt: -1 });

    res.json({ tasks });
  } catch (err) {
    console.error('getAllTasks error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};