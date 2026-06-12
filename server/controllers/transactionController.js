// ============================================================
// transactionController.js — CRUD for Transactions
// ------------------------------------------------------------
// Handles creating, reading, and deleting transactions.
// Every function here uses req.user (set by authMiddleware)
// to make sure users can only touch their own data.
// ============================================================

const Transaction = require("../models/Transaction");

// ============================================================
// GET /api/transactions — Get all transactions for this user
// ============================================================
const getTransactions = async (req, res) => {
  try {
    // Find all transactions that belong to the logged-in user.
    // .sort({ date: -1 }) puts the newest transactions first.
    const transactions = await Transaction.find({ user: req.user._id }).sort({
      date: -1,
    });

    res.json(transactions);
  } catch (error) {
    console.error("Get transactions error:", error.message);
    res.status(500).json({ message: "Server error fetching transactions" });
  }
};

// ============================================================
// POST /api/transactions — Add a new transaction
// ============================================================
const addTransaction = async (req, res) => {
  try {
    const { title, amount, type, category, date } = req.body;

    // Basic validation
    if (!title || !amount || !type || !category) {
      return res.status(400).json({ message: "Please fill in all fields" });
    }

    // Create the transaction and link it to the current user
    const transaction = await Transaction.create({
      user: req.user._id,
      title,
      amount,
      type,
      category,
      date: date || Date.now(), // use provided date, or default to today
    });

    res.status(201).json(transaction);
  } catch (error) {
    console.error("Add transaction error:", error.message);
    res.status(500).json({ message: "Server error adding transaction" });
  }
};

// ============================================================
// DELETE /api/transactions/:id — Delete a transaction
// ============================================================
const deleteTransaction = async (req, res) => {
  try {
    // Find the transaction by its ID
    const transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    // IMPORTANT: Make sure the transaction belongs to the logged-in user.
    // Without this check, any logged-in user could delete anyone's data!
    if (transaction.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    await Transaction.findByIdAndDelete(req.params.id);

    res.json({ message: "Transaction removed" });
  } catch (error) {
    console.error("Delete transaction error:", error.message);
    res.status(500).json({ message: "Server error deleting transaction" });
  }
};

module.exports = { getTransactions, addTransaction, deleteTransaction };
