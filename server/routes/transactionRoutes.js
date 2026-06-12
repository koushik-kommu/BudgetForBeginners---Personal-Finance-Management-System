// ============================================================
// transactionRoutes.js — Transaction Endpoints
// ------------------------------------------------------------
// All routes here are protected by the "protect" middleware.
// That means a user MUST be logged in (have a valid JWT) to
// access any of these endpoints.
// ============================================================

const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const {
  getTransactions,
  addTransaction,
  deleteTransaction,
} = require("../controllers/transactionController");

// Every route below requires authentication
// GET  /api/transactions      — fetch all transactions for this user
// POST /api/transactions      — add a new transaction
router.route("/").get(protect, getTransactions).post(protect, addTransaction);

// DELETE /api/transactions/:id — delete a specific transaction
router.route("/:id").delete(protect, deleteTransaction);

module.exports = router;
