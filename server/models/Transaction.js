// ============================================================
// Transaction.js — Mongoose Schema for Transactions
// ------------------------------------------------------------
// Each transaction represents a single income or expense entry.
// Every transaction is linked to a specific user through the
// "user" field, so users can only see their own data.
// ============================================================

const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
  {
    // Link this transaction to the user who created it.
    // "ref: 'User'" tells Mongoose this ID points to the User collection.
    // This is how we make sure each user only sees their own transactions.
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // A short description like "Grocery shopping" or "Freelance payment"
    title: {
      type: String,
      required: [true, "Please add a title"],
      trim: true,
    },

    // The dollar amount — always stored as a positive number.
    // We use the "type" field below to know if it's income or expense.
    amount: {
      type: Number,
      required: [true, "Please add an amount"],
      min: [0, "Amount cannot be negative"],
    },

    // Either "Income" or "Expense" — we use an enum to restrict
    // it to only these two values. This prevents typos or bad data.
    type: {
      type: String,
      enum: ["Income", "Expense"],
      required: [true, "Please specify Income or Expense"],
    },

    // A category like "Food", "Rent", "Salary", etc.
    category: {
      type: String,
      required: [true, "Please add a category"],
      trim: true,
    },

    // The date of the transaction. Defaults to right now if not provided.
    date: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Transaction", transactionSchema);
