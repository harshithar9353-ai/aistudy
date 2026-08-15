const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");
const chat = require("../controllers/chatController");

// =====================================================
// AI CHAT
// =====================================================

router.post("/", auth, chat.askQuestion);

// =====================================================
// CREATE NEW CHAT
// =====================================================

router.post("/new", auth, chat.createChat);

// =====================================================
// CHAT HISTORY
// =====================================================

router.get("/history", auth, chat.getChatHistory);

// =====================================================
// GET SINGLE CHAT
// =====================================================

router.get("/:id", auth, chat.getChat);

// =====================================================
// DELETE CHAT
// =====================================================

router.delete("/:id", auth, chat.deleteChat);

// =====================================================
// CLEAR CHAT
// =====================================================

router.delete("/:id/clear", auth, chat.clearChat);

module.exports = router;