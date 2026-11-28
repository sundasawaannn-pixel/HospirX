// backend/controllers/authController.js
import bcrypt from "bcryptjs";
import User from "../models/User.js";
// Ensure these functions exist in ../utils/generateToken.js
import { generateAccessToken, generateRefreshToken } from "../utils/generateToken.js";

/**
 * Register a new user
 * Public route
 */
export const register = async (req, res, next) => {
  try {
    const { name, email, password, role, hospital } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email and password are required" });
    }

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: "Email already registered" });

    // Password will be hashed by the User model's pre-save hook
    const user = await User.create({
      name,
      email,
      password,
      roles: role ? [role] : ["patient"],
      hospital: hospital || null,
    });

    const token = generateAccessToken(user);
    const refresh = generateRefreshToken(user);

    res.status(201).json({
      user: { id: user._id, name: user.name, email: user.email, roles: user.roles, hospital: user.hospital },
      token,
      refresh,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Login existing user
 * Public route
 */
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: "Email and password are required" });

    // Explicitly select password field since it has select: false
    const user = await User.findOne({ email }).select('+password');
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    // Use the comparePassword method from User model
    const match = await user.comparePassword(password);
    if (!match) return res.status(401).json({ message: "Invalid credentials" });

    const token = generateAccessToken(user);
    const refresh = generateRefreshToken(user);

    res.json({
      user: { id: user._id, name: user.name, email: user.email, roles: user.roles, hospital: user.hospital },
      token,
      refresh,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Optional: refresh token endpoint (simple)
 */
export const refreshToken = async (req, res, next) => {
  try {
    const { refresh } = req.body;
    if (!refresh) return res.status(400).json({ message: "Refresh token required" });

    // For simplicity decode refresh using same secret
    // In prod, store refresh tokens in DB or use a separate secret
    import("jsonwebtoken").then(({ default: jwt }) => {
      try {
        const decoded = jwt.verify(refresh, process.env.JWT_REFRESH_SECRET || process.env.JWT_SECRET);
        // re-issue access token
        User.findById(decoded.id).then((user) => {
          if (!user) return res.status(401).json({ message: "Invalid refresh token" });
          const newToken = generateAccessToken(user);
          return res.json({ token: newToken });
        }).catch(next);
      } catch (e) {
        return res.status(401).json({ message: "Invalid or expired refresh token" });
      }
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Get user profile (Protected route)
 * Private route - Requires authentication middleware (e.g., verifyToken)
 * * This function was missing and caused the 'getProfile' error.
 */
export const getProfile = async (req, res, next) => {
    try {
        // This assumes your authentication middleware (protect/verifyToken)
        // has successfully attached the decoded user object to req.user.
        const user = req.user; 
        
        if (!user) {
            // This should only happen if the authentication middleware fails.
            return res.status(404).json({ message: "User not found or not authenticated" });
        }
        
        // Return the current user's data
        res.status(200).json({
            id: user._id, 
            name: user.name, 
            email: user.email, 
            roles: user.roles, 
            hospital: user.hospital 
        });
    } catch (err) {
        next(err);
    }
};