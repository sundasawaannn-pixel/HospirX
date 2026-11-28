// backend/middlewares/validateMiddleware.js
import { validationResult } from "express-validator";

/**
 * Validation Request Middleware
 * -----------------------------
 * Used with express-validator
 */
export const validateRequest = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(422).json({
      message: "Validation Failed",
      errors: errors.array(),
    });
  }

  next();
};
