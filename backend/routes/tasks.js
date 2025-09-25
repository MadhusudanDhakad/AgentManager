// routes/tasks.js
const express = require('express');
const router = express.Router();

const upload = require('../middleware/uploadMiddleware');
const tasksController = require('../controllers/tasksController');
const authMiddleware = require('../middleware/authMiddleware');

// all task routes require admin auth
router.use(authMiddleware);

// Upload & distribute
router.post('/upload', upload.single('file'), tasksController.uploadTasks);

// Get all tasks (admin)
router.get('/', tasksController.getAllTasks);

// Get tasks for a specific agent
router.get('/agent/:agentId', tasksController.getTasksByAgent);

module.exports = router;