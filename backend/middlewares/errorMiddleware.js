// backend/middlewares/errorMiddleware.js

/**
 * Middleware to handle 404 (Not Found) errors.
 * This should be placed immediately before the main error handler in server.js.
 */
export const notFound = (req, res, next) => {
    // Creates a descriptive 404 error
    const error = new Error(`Not Found - ${req.originalUrl}`);
    res.status(404);
    next(error); // Pass the error to the errorHandler
};

/**
 * General Error Handling Middleware.
 * This should be the last middleware added in server.js.
 */
export const errorHandler = (err, req, res, next) => {
    // Log error to console for debugging
    console.error('❌ Error:', err.message);
    console.error('Stack:', err.stack);
    
    // Sometimes the status code is already set (e.g., 401 from protect, 404 from notFound)
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    
    res.status(statusCode);
    
    res.json({
        message: err.message,
        // Only include stack trace in development mode for debugging
        stack: process.env.NODE_ENV === 'production' ? null : err.stack,
    });
};