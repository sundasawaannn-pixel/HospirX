// server.js — MediSphere Backend (Final Stable Version)

// --------------------
// Load Environment Vars
// --------------------
import dotenv from "dotenv";
dotenv.config();

// --------------------
// Core Modules
// --------------------
import express from "express";
import cors from "cors";
import morgan from "morgan";
import connectDB from "./config/db.js";

// --------------------
// Route Imports
// --------------------
import authRoutes from "./routes/authRoutes.js";
import hospitalRoutes from "./routes/hospitalRoutes.js";
import appointmentRoutes from "./routes/appointmentRoutes.js";
import medicalRecordRoutes from "./routes/medicalRecordRoutes.js";
import chatbotRoutes from "./routes/chatRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import prescriptionRoutes from "./routes/prescriptionRoutes.js";

// --------------------
// Error Middlewares
// --------------------
import { errorHandler, notFound } from "./middlewares/errorMiddleware.js";

// --------------------
// Initialize App
// --------------------
const app = express();

// --------------------
// Global Middlewares
// --------------------
app.use(express.json());
app.use('/uploads', express.static('uploads'));


// CORS Configuration - Allow frontend and dashboard
app.use(cors({
  origin: [
    process.env.FRONTEND_URL || "http://localhost:5173",
    process.env.DASHBOARD_URL || "http://localhost:5174",
    process.env.CLIENT_URL || "http://localhost:5173",
  ],
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use(morgan("dev"));

// --------------------
// Connect Database
// --------------------
connectDB();

// --------------------
// Health Check Route
// --------------------
app.get("/", (req, res) => {
  return res.status(200).json({
    status: "success",
    message: "MediSphere Backend API is running successfully...",
  });
});

// --------------------
// API Routes
// --------------------
app.use("/api/auth", authRoutes);
app.use("/api/hospitals", hospitalRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/medical-records", medicalRecordRoutes);
app.use("/api/chatbot", chatbotRoutes);
app.use("/api/users", userRoutes);
app.use("/api/prescriptions", prescriptionRoutes);

// --------------------
// Error Handlers
// --------------------
app.use(notFound);       // Handles 404s
app.use(errorHandler);   // Handles other errors

// --------------------
// Start Server
// --------------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;
