// File: ../utils/generateToken.js

import jwt from "jsonwebtoken";

// 1. Access Token Generator
export const generateAccessToken = (user) => {
    // Access token for short-term authentication
    return jwt.sign(
        {
            id: user._id,
            role: user.role,  // Add primary role
            roles: user.roles,
            email: user.email,
            hospital: user.hospital,
        },
        // Use the same JWT_SECRET as the auth middleware
        process.env.JWT_SECRET || "yourSecretKeyHere", 
        { expiresIn: "24h" } // 24 hours
    );
};

// 2. Refresh Token Generator
export const generateRefreshToken = (user) => {
    // Refresh token for long-term session maintenance
    return jwt.sign(
        {
            id: user._id,
        },
        process.env.JWT_SECRET || "yourSecretKeyHere",
        { expiresIn: "7d" } // 7 days
    );
};