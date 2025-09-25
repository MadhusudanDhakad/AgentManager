// controllers/agentsController.js
const { validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const Agent = require('../models/Agent');
const Task = require('../models/Task');

console.log("Agent model keys:", Object.keys(Agent));

/**
 * Create a new agent
 * POST /api/agents
 */
exports.createAgent = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() });

  const { name, email, mobile, password } = req.body;

  try {
    // check duplicates
    const emailExists = await Agent.findOne({ email: email.toLowerCase().trim() });
    if (emailExists) return res.status(409).json({ message: 'Email already in use' });

    const mobileExists = await Agent.findOne({ mobile: mobile.trim() });
    if (mobileExists) return res.status(409).json({ message: 'Mobile already in use' });

    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);

    const agent = new Agent({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      mobile: mobile.trim(),
      password: hashed,
    });

    await agent.save();

    // don't return password
    const { password: _p, ...agentData } = agent.toObject();
    return res.status(201).json({ agent: agentData });
  } catch (err) {
    console.error('createAgent error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
};

/**
 * 
 * Get Single Agent
 */

// exports.getAgent = async (req, res) => {
//   try {
//     const agent = await Agent.findById(req.params.id).select('-password');
//     if (!agent) return res.status(404).json({ message: 'Agent not found' });
//     return res.json(agent);
//   } catch (err) {
//     console.error('getAgent error:', err);
//     return res.status(500).json({ message: 'Server error' });
//   }
// };



/**
 * Get all agents
 * GET /api/agents
 * optional query params: ?page=1&limit=20
 */
exports.getAgents = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page || '1', 10));
    const limit = Math.max(1, parseInt(req.query.limit || '50', 10));
    const skip = (page - 1) * limit;

    const [agents, total] = await Promise.all([
      Agent.find().skip(skip).limit(limit).select('-password').sort({ createdAt: -1 }),
      Agent.countDocuments(),
    ]);

    return res.json({ agents, total, page, limit });
  } catch (err) {
    console.error('getAgents error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
};


/**
 * Get single agent by id
 * GET /api/agents/:id
 */
exports.getAgentById = async (req, res) => {
  try {
    const agent = await Agent.findById(req.params.id).select('-password');
    if (!agent) {
      return res.status(404).json({ message: 'Agent not found' });
    }
    return res.json({ agent });
  } catch (err) {
    console.error('getAgentById error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
};


/**
 * Update agent by id
 * PUT /api/agents/:id
 */
exports.updateAgent = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() });

  const agentId = req.params.id;
  const { name, email, mobile, password, isActive } = req.body;

  try {
    const agent = await Agent.findById(agentId);
    if (!agent) return res.status(404).json({ message: 'Agent not found' });

    // if email changed, check duplicate
    if (email && email.toLowerCase().trim() !== agent.email) {
      const exists = await Agent.findOne({ email: email.toLowerCase().trim(), _id: { $ne: agentId } });
      if (exists) return res.status(409).json({ message: 'Email already in use' });
      agent.email = email.toLowerCase().trim();
    }

    // if mobile changed, check duplicate
    if (mobile && mobile.trim() !== agent.mobile) {
      const exists = await Agent.findOne({ mobile: mobile.trim(), _id: { $ne: agentId } });
      if (exists) return res.status(409).json({ message: 'Mobile already in use' });
      agent.mobile = mobile.trim();
    }

    if (name) agent.name = name.trim();
    if (typeof isActive === 'boolean') agent.isActive = isActive;

    if (password) {
      const salt = await bcrypt.genSalt(10);
      agent.password = await bcrypt.hash(password, salt);
    }

    await agent.save();
    const { password: _p, ...agentData } = agent.toObject();
    return res.json({ agent: agentData });
  } catch (err) {
    console.error('updateAgent error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
};

/**
 * Delete agent by id
 * DELETE /api/agents/:id
 */
exports.deleteAgent = async (req, res) => {
  const agentId = req.params.id;
  try {
    const agent = await Agent.findById(agentId);
    if (!agent) return res.status(404).json({ message: 'Agent not found' });

    // If you want soft-delete, set isActive=false instead of remove.
    await Agent.deleteOne({ _id: agentId });

    return res.json({ message: 'Agent deleted' });
  } catch (err) {
    console.error('deleteAgent error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
};


/**
 * Get tasks
 */
exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.find().populate("agent", "name email");
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};