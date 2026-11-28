// backend/controllers/chatbotController.js
import axios from "axios";

/**
 * Chatbot Controller
 * -------------------
 * Handles user chatbot messages and returns AI-generated responses from the Python chatbot service.
 */

// Chatbot service URL (Python Flask service)
const CHATBOT_SERVICE_URL = process.env.CHATBOT_SERVICE_URL || "http://localhost:5001";

/**
 * @desc Ask the chatbot a question
 * @route POST /api/chatbot/bot
 * @access Private
 */
export const askChatbot = async (req, res, next) => {
  try {
    const { message } = req.body;

    if (!message || message.trim().length === 0) {
      return res.status(400).json({ 
        success: false,
        message: "Message is required." 
      });
    }

    // Generate session ID from user ID if authenticated, otherwise use 'anonymous'
    const sessionId = req.user?._id?.toString() || 'anonymous';

    // Send request to Python chatbot service
    const response = await axios.post(
      `${CHATBOT_SERVICE_URL}/api/chat`,
      {
        message: message.trim(),
        sessionId: sessionId
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
        timeout: 10000 // 10 second timeout
      }
    );

    const reply = response.data?.response || "I'm sorry, I could not generate a response.";

    res.json({
      success: true,
      reply,
      sessionId: response.data?.sessionId
    });
  } catch (error) {
    console.error("Chatbot Error:", error?.response?.data || error.message);

    // Check if chatbot service is unavailable
    if (error.code === 'ECONNREFUSED' || error.code === 'ETIMEDOUT') {
      return res.status(503).json({
        success: false,
        message: "Chatbot service is currently unavailable. Please try again later.",
        error: "Service connection failed"
      });
    }

    return res.status(500).json({
      success: false,
      message: "An error occurred while processing your request.",
      error: error.message
    });
  }
};

/**
 * @desc Get chatbot conversation history
 * @route GET /api/chatbot/history
 * @access Private
 */
export const getChatHistory = async (req, res) => {
  try {
    const sessionId = req.user?._id?.toString() || 'anonymous';

    const response = await axios.get(
      `${CHATBOT_SERVICE_URL}/api/chat/history/${sessionId}`,
      {
        timeout: 5000
      }
    );

    res.json({
      success: true,
      history: response.data?.history || []
    });
  } catch (error) {
    console.error("Chat History Error:", error?.response?.data || error.message);
    
    return res.status(500).json({
      success: false,
      message: "Could not retrieve chat history.",
      error: error.message
    });
  }
};

/**
 * @desc Clear chatbot conversation history
 * @route DELETE /api/chatbot/history
 * @access Private
 */
export const clearChatHistory = async (req, res) => {
  try {
    const sessionId = req.user?._id?.toString() || 'anonymous';

    await axios.delete(
      `${CHATBOT_SERVICE_URL}/api/chat/clear/${sessionId}`,
      {
        timeout: 5000
      }
    );

    res.json({
      success: true,
      message: "Chat history cleared successfully."
    });
  } catch (error) {
    console.error("Clear History Error:", error?.response?.data || error.message);
    
    return res.status(500).json({
      success: false,
      message: "Could not clear chat history.",
      error: error.message
    });
  }
};
