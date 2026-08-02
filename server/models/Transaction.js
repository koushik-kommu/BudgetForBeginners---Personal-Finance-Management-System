const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    title: {
      type: String,
      required: [true, "Please add a title"],
      trim: true,
      maxlength: [100, "Title cannot exceed 100 characters"],
    },

    amount: {
      type: Number,
      required: [true, "Please add an amount"],
      min: [0.01, "Amount must be greater than zero"],
    },

    type: {
      type: String,
      enum: {
        values: ["Income", "Expense"],
        message: "Type must be either Income or Expense",
      },
      required: [true, "Please specify Income or Expense"],
    },

    category: {
      type: String,
      required: [true, "Please add a category"],
      trim: true,
      maxlength: [50, "Category cannot exceed 50 characters"],
    },

    date: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index for efficient user-specific transaction list querying sorted by date
transactionSchema.index({ user: 1, date: -1 });

module.exports = mongoose.model("Transaction", transactionSchema);

