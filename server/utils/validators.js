// ============================================================
// validators.js — Input Validation Utilities
// ------------------------------------------------------------
// Utility functions for validating user registration, emails,
// and transaction data across the backend application.
// ============================================================

/**
 * Validates email format using a robust regular expression.
 * @param {string} email
 * @returns {boolean}
 */
const isValidEmail = (email) => {
  if (typeof email !== "string") return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
};

/**
 * Validates that amount is a positive number.
 * @param {number|string} amount
 * @returns {boolean}
 */
const isValidAmount = (amount) => {
  const num = Number(amount);
  return !isNaN(num) && isFinite(num) && num > 0;
};

/**
 * Sanitizes input string by trimming whitespace.
 * @param {string} str
 * @returns {string}
 */
const sanitizeInput = (str) => {
  return typeof str === "string" ? str.trim() : "";
};

module.exports = {
  isValidEmail,
  isValidAmount,
  sanitizeInput,
};
