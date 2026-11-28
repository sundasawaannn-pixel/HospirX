// backend/middlewares/asyncHandler.js

/**
 * Async Handler Wrapper
 * ----------------------
 * Wrap controller functions to auto-catch errors
 *
 * Example:
 *   router.get("/", asyncHandler(controllerFunction))
 */

export const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};
