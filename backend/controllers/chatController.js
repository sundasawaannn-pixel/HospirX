// backend/controllers/chatController.js
import ChatMessage from "../models/ChatMessage.js";

/* ---------------- USER ↔ USER CHAT FUNCTIONS ---------------- */

/**
 * Creates and saves a new user-to-user message.
 * @route POST /api/chat/message
 * @access Private
 */
export const createMessage = async (req, res, next) => {
    try {
        const { receiverId, content } = req.body;
        const senderId = req.user.id; // From auth middleware
        
        if (!receiverId || !content) {
            return res.status(400).json({ message: "Receiver ID and content are required." });
        }

        const message = await ChatMessage.create({
            user: senderId,
            message: content,
            sender: "user",
        });

        res.status(201).json({ success: true, message: "Message sent successfully.", data: message });
    } catch (error) {
        console.error("Error creating message:", error.message);
        next(error);
    }
};

/**
 * Retrieves the chat history between two users.
 * @route GET /api/chat/conversation/:userId
 * @access Private
 */
export const getConversation = async (req, res, next) => {
    try {
        const { userId } = req.params;
        const currentUserId = req.user.id;
        
        // Fetch messages between the two users
        const messages = await ChatMessage.find({
            user: { $in: [currentUserId, userId] }
        }).sort({ createdAt: 1 });
        
        res.status(200).json({ conversation: messages });
    } catch (error) {
        console.error("Error retrieving conversation:", error.message);
        next(error);
    }
};