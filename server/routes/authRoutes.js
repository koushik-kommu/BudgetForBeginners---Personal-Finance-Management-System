// ============================================================
// authRoutes.js — Authentication Endpoints
// ------------------------------------------------------------
// Routes are like a table of contents. They map URLs to
// controller functions. We keep them thin — no business logic
// here, just "when someone hits THIS url, run THIS function."
// ============================================================

const express = require("express");
const router = express.Router();
const { signup, login } = require("../controllers/authController");

// POST /api/auth/signup — create a new account
router.post("/signup", signup);

// POST /api/auth/login — log into an existing account
router.post("/login", login);

module.exports = router;
