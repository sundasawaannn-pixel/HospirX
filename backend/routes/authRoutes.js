import express from "express";
import {
    // Controller exports 'register', we import it *as* 'registerUser'
    register as registerUser, 
    // Controller exports 'login', we import it *as* 'loginUser'
    login as loginUser, 
    // This function is now correctly exported from the controller
    getProfile,
} from "../controllers/authController.js";

// Ensure this file exists and exports the 'protect' middleware
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

// --- Public Authentication Routes ---
// Handles user registration.
router.post("/register", registerUser);

// Handles user login.
router.post("/login", loginUser);

// --- Protected Routes ---
// Fetches the profile of the currently logged-in user.
// The 'protect' middleware runs first to verify the token.
router.get("/profile", protect, getProfile);

export default router;