import express from "express";
import {
  createMessage,
  getConversation,
} from "../controllers/chatController.js";

// Import chatbot functions from the dedicated chatbot controller
import { 
  askChatbot, 
  getChatHistory, 
  clearChatHistory 
} from "../controllers/chatbotController.js"; 

import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

/* ---------------- USER ↔ USER CHAT ---------------- */

/**
 * @route POST /api/chat/message
 * @desc Send a user-to-user message
 * @access Private (Requires 'protect' middleware)
 */
router.post("/message", protect, createMessage);

/**
 * @route GET /api/chat/conversation/:userId
 * @desc Get chat history between the current user and :userId
 * @access Private (Requires 'protect' middleware)
 */
router.get("/conversation/:userId", protect, getConversation);


/* ---------------- AI CHATBOT ---------------- */

/**
 * @route POST /api/chatbot/bot
 * @desc Send a message/prompt to the AI chatbot and receive a reply
 * @access Public (No authentication required for basic chatbot functionality)
 */
router.post("/bot", askChatbot);

/**
 * @route GET /api/chatbot/history
 * @desc Get chatbot conversation history for the current user
 * @access Private (Requires 'protect' middleware)
 */
router.get("/history", protect, getChatHistory);

/**
 * @route DELETE /api/chatbot/history
 * @desc Clear chatbot conversation history for the current user
 * @access Private (Requires 'protect' middleware)
 */
router.delete("/history", protect, clearChatHistory);


export default router;
