// routes/agents.js
const express = require("express");
const router = express.Router();
const { body, param } = require("express-validator");

const agentsController = require("../controllers/agentsController");
const authMiddleware = require("../middleware/authMiddleware");

// Validation rules
const createValidation = [
  body("name").notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Valid email is required"),
  body("mobile").notEmpty().withMessage("Mobile is required"),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password should be at least 6 characters"),
];

const updateValidation = [
  param("id").isMongoId().withMessage("Valid agent id required"),
  body("email").optional().isEmail().withMessage("Valid email is required"),
  body("mobile").optional().notEmpty().withMessage("Mobile is required"),
  body("password")
    .optional({ checkFalsy: true })
    .isLength({ min: 6 })
    .withMessage("Password should be at least 6 characters"),
];

// All agent routes are protected: only authenticated admins can manage agents
router.use(authMiddleware);

// Create
router.post("/", createValidation, agentsController.createAgent);

// List
router.get("/", agentsController.getAgents);

// Get single agent
router.get(
  "/:id",
  param("id").isMongoId().withMessage("Valid agent id required"),
  agentsController.getAgentById
  // agentsController.getAgents
);

// Update
router.put("/:id", updateValidation, agentsController.updateAgent);

// Delete
router.delete(
  "/:id",
  param("id").isMongoId().withMessage("Valid agent id required"),
  agentsController.deleteAgent
);

module.exports = router;
