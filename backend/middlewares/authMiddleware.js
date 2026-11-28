// backend/middlewares/authMiddleware.js
import jwt from "jsonwebtoken";

/**
 * Authentication Middleware: protect
 * -------------------------
 * Verifies JWT and attaches user payload to req.user
 * @access Private
 */
export const protect = (req, res, next) => {
  try {
    const header = req.headers.authorization;

    if (!header || !header.startsWith("Bearer ")) {
      console.log('❌ Auth Error: No Bearer token in header');
      const error = new Error("Unauthorized: Token missing");
      error.statusCode = 401;
      return next(error);
    }

    const token = header.split(" ")[1];
    console.log('🔑 Token received:', token.substring(0, 20) + '...');
    
    // Check if JWT_SECRET is defined
    if (!process.env.JWT_SECRET) {
      console.error("❌ JWT_SECRET is not defined in environment variables.");
      const error = new Error("Server Error: Authentication secret missing.");
      error.statusCode = 500;
      return next(error);
    }
    
    console.log('🔐 JWT_SECRET exists:', process.env.JWT_SECRET.substring(0, 10) + '...');
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log('✅ Token verified successfully. User:', decoded.email || decoded.id);

    // Attach decoded user payload (e.g., { id, email, roles, hospital })
    req.user = decoded; 
    next();
  } catch (err) {
    // Handle JWT verification failures (expired, invalid signature)
    console.log('❌ JWT Verification Error:', err.message);
    console.log('Error name:', err.name);
    const error = new Error("Invalid or expired token");
    error.statusCode = 401;
    return next(error);
  }
};

/**
 * Authorization Middleware: authorizeRoles
 * --------------------------
 * Checks if the authenticated user's role is included in the list of allowed roles.
 * This is the missing export that caused the error!
 * @param {string[]} allowedRoles - List of roles permitted to access the route.
 * @access Private
 */
export const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    // Ensure req.user and req.user.roles exist (should be guaranteed by 'protect' middleware)
    if (!req.user || !req.user.roles) {
      const error = new Error("Authorization failed: User data missing.");
      error.statusCode = 401;
      return next(error);
    }

    // Check if ANY of the user's roles are in the allowed list
    const hasRequiredRole = req.user.roles.some(userRole => 
      allowedRoles.includes(userRole)
    );

    if (!hasRequiredRole) {
      const error = new Error("Forbidden: You do not have the required role to access this resource.");
      error.statusCode = 403;
      return next(error);
    }
    
    next();
  };
};