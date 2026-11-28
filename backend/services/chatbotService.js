// services/chatbotService.js
import axios from "axios";

class ChatbotService {
  constructor() {
    this.apiKey = process.env.LLM_API_KEY;
    this.endpoint = process.env.LLM_ENDPOINT || "https://api.openai.com/v1/chat/completions";
  }

  async getReply(prompt) {
    try {
      if (!this.apiKey) throw new Error("LLM API key missing");

      const response = await axios.post(
        this.endpoint,
        {
          model: "gpt-4o-mini",
          messages: [{ role: "user", content: prompt }],
          temperature: 0.2,
        },
        {
          headers: {
            "Authorization": `Bearer ${this.apiKey}`,
            "Content-Type": "application/json",
          },
        }
      );

      return response.data.choices?.[0]?.message?.content ?? "No response.";
    } catch (err) {
      console.error("Chatbot Service Error:", err.message);
      return "I’m having trouble responding right now. Please try again.";
    }
  }
}

export default new ChatbotService();
