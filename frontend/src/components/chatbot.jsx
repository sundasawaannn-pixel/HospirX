import React, { useState, useEffect, useRef } from "react";
import axios from "axios";

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hi! I am MediBot. How can I assist you today?", user: false },
  ]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Get API URL from config or environment
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

  const handleSend = async (e) => {
    e.preventDefault();
    const input = e.target.elements.msg.value.trim();
    if (!input) return;

    const newUserMsg = { text: input, user: true };
    setMessages((prev) => [...prev, newUserMsg]);
    e.target.reset();

    // Show loading indicator
    setLoading(true);

    try {
      // Get auth token from localStorage (may be null for unauthenticated users)
      const token = localStorage.getItem("token");
      
      // Prepare headers - only add Authorization if token exists
      const headers = {
        "Content-Type": "application/json",
      };
      
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }
      
      // Send message to backend
      const response = await axios.post(
        `${API_URL}/api/chatbot/bot`,
        { message: input },
        { headers }
      );

      const botReply = response.data?.reply || "I'm sorry, I couldn't process that request.";
      const newBotMsg = { text: botReply, user: false };
      setMessages((prev) => [...prev, newBotMsg]);
    } catch (error) {
      console.error("Chatbot error:", error);
      
      let errorMessage = "Sorry, I'm having trouble connecting. Please try again later.";
      
      if (error.response?.status === 401) {
        errorMessage = "For personalized assistance, please log in to your account. I can still answer general questions!";
      } else if (error.response?.status === 503) {
        errorMessage = "Chatbot service is currently unavailable. Please try again later.";
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      }
      
      const errorBotMsg = { text: errorMessage, user: false };
      setMessages((prev) => [...prev, errorBotMsg]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="chatbot">
      {/* Floating Button */}
      <button
        className="btn btn-dark position-fixed bottom-0 end-0 m-4 shadow-lg rounded-circle"
        style={{ width: "60px", height: "60px", fontSize: "24px", zIndex: 1000 }}
        onClick={() => setOpen(!open)}
        aria-label="Toggle chatbot"
      >
        {open ? "✖" : "💬"}
      </button>

      {/* Chat Window */}
      {open && (
        <div
          className="card position-fixed bottom-0 end-0 m-4 shadow-lg"
          style={{
            width: "350px",
            backgroundColor: "white",
            color: "black",
            borderRadius: "15px",
            border: "2px solid #000",
            animation: "slideUp 0.3s ease",
            zIndex: 999,
            maxHeight: "550px",
          }}
        >
          <div
            className="card-header bg-dark text-white fw-bold text-center d-flex justify-content-between align-items-center"
            style={{ borderTopLeftRadius: "15px", borderTopRightRadius: "15px", padding: "12px" }}
          >
            <span>🤖 MediSphere Chatbot</span>
            <button
              className="btn btn-sm btn-light rounded-circle"
              onClick={() => setOpen(false)}
              style={{ width: "30px", height: "30px", padding: "0" }}
              aria-label="Close chatbot"
            >
              ✖
            </button>
          </div>

          <div
            className="card-body"
            style={{
              maxHeight: "400px",
              overflowY: "auto",
              backgroundColor: "#f9f9f9",
              padding: "15px",
            }}
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`d-flex mb-3 ${
                  msg.user ? "justify-content-end" : "justify-content-start"
                }`}
              >
                <span
                  className={`p-2 px-3 rounded-3 ${
                    msg.user
                      ? "bg-dark text-white"
                      : "bg-light text-black border border-dark"
                  }`}
                  style={{ 
                    maxWidth: "80%", 
                    fontSize: "14px",
                    wordWrap: "break-word",
                    boxShadow: msg.user ? "0 2px 5px rgba(0,0,0,0.2)" : "0 2px 5px rgba(0,0,0,0.1)"
                  }}
                >
                  {msg.text}
                </span>
              </div>
            ))}
            
            {/* Loading indicator */}
            {loading && (
              <div className="d-flex justify-content-start mb-3">
                <span
                  className="p-2 px-3 rounded-3 bg-light text-black border border-dark"
                  style={{ fontSize: "14px" }}
                >
                  <span className="spinner-border spinner-border-sm me-2" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </span>
                  Typing...
                </span>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          <form
            className="card-footer d-flex bg-white border-top p-2"
            onSubmit={handleSend}
            style={{ borderBottomLeftRadius: "15px", borderBottomRightRadius: "15px" }}
          >
            <input
              type="text"
              name="msg"
              className="form-control me-2 bg-white text-black border-dark"
              placeholder="Type your message..."
              disabled={loading}
              style={{ fontSize: "14px" }}
            />
            <button 
              className="btn btn-dark px-3 rounded-circle" 
              type="submit"
              disabled={loading}
              style={{ width: "45px", height: "45px" }}
              aria-label="Send message"
            >
              ➤
            </button>
          </form>
        </div>
      )}

      {/* Animation */}
      <style>
        {`
          @keyframes slideUp {
            from { transform: translateY(50px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }
        `}
      </style>
    </div>
  );
}

export default Chatbot;

