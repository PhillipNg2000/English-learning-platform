const express = require("express");
const router = express.Router();
const { chatWithAI } = require("../controllers/aiController");
const authMiddleware = require("../middleware/authMiddleware");

// Protected route: Only logged in users can chat with AI to prevent spam
router.post("/ai/chat", authMiddleware, chatWithAI);

module.exports = router;
