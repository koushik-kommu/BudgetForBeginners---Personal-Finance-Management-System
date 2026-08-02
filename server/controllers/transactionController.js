const mongoose = require("mongoose");
const Transaction = require("../models/Transaction");
const { isValidAmount, sanitizeInput } = require("../utils/validators");

// GET /api/transactions — Get all transactions for this user
const getTransactions = async (req, res, next) => {
  try {
    const transactions = await Transaction.find({ user: req.user._id }).sort({
      date: -1,
    });

    return res.json(transactions);
  } catch (error) {
    next(error);
  }
};

// POST /api/transactions — Add a new transaction
const addTransaction = async (req, res, next) => {
  try {
    const title = sanitizeInput(req.body.title);
    const category = sanitizeInput(req.body.category);
    const { amount, type, date } = req.body;

    if (!title || amount === undefined || !type || !category) {
      return res.status(400).json({ message: "Please fill in all required fields" });
    }

    if (!isValidAmount(amount)) {
      return res.status(400).json({ message: "Amount must be a positive number" });
    }

    if (!["Income", "Expense"].includes(type)) {
      return res.status(400).json({ message: "Type must be either Income or Expense" });
    }

    const transaction = await Transaction.create({
      user: req.user._id,
      title,
      amount: Number(amount),
      type,
      category,
      date: date ? new Date(date) : Date.now(),
    });

    return res.status(201).json(transaction);
  } catch (error) {
    next(error);
  }
};

// DELETE /api/transactions/:id — Delete a transaction
const deleteTransaction = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid transaction ID format" });
    }

    const transaction = await Transaction.findById(id);

    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    // Ensure transaction belongs to the logged-in user
    if (transaction.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to delete this transaction" });
    }

    await Transaction.findByIdAndDelete(id);

    return res.json({ message: "Transaction removed successfully" });
  } catch (error) {
    next(error);
  }
};

module.exports = { getTransactions, addTransaction, deleteTransaction };

