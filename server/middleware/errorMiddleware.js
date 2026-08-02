// ============================================================
// errorMiddleware.js — Centralized Error & 404 Handlers
// ------------------------------------------------------------
// Catches unhandled routes and API runtime errors, returning
// structured JSON error responses instead of HTML standard stack pages.
// ============================================================

/**
 * Catches 404 for requests hitting undefined API endpoints.
 */
const notFound = (req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error);
};

/**
 * Global error handler middleware for Express.
 */
const errorHandler = (err, req, res, next) => {
  // If status code is 200 by accident, default to 500
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  res.status(statusCode).json({
    message: err.message || "Internal Server Error",
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
};

module.exports = { notFound, errorHandler };
