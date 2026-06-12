// ============================================================
// TransactionForm.jsx — Add a New Transaction
// ------------------------------------------------------------
// A controlled form where each input is tied to a piece of
// state via useState. When the user submits, we send the data
// to the backend and then call onTransactionAdded() so the
// parent component (Dashboard) can refresh the list.
//
// Interview tip: "Controlled components" means React controls
// the form values through state. The input's value always
// matches what's in state, and onChange updates state.
// ============================================================

import { useState } from "react";
import API from "../api/axios";

const TransactionForm = ({ onTransactionAdded }) => {
  // Each form field gets its own piece of state
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("Expense");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    // Prevent the browser from refreshing the page on form submit
    e.preventDefault();
    setError("");

    // Basic check — make sure nothing is empty
    if (!title || !amount || !category) {
      setError("Please fill in all fields.");
      return;
    }

    try {
      // Send the new transaction to our backend API
      await API.post("/transactions", {
        title,
        amount: parseFloat(amount), // convert string to number
        type,
        category,
        date: date || undefined, // let backend use default if empty
      });

      // Clear the form after successful submission
      setTitle("");
      setAmount("");
      setType("Expense");
      setCategory("");
      setDate("");

      // Tell the parent (Dashboard) to refresh the transaction list
      onTransactionAdded();
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong.");
    }
  };

  return (
    <form className="transaction-form" onSubmit={handleSubmit}>
      <h2>Add Transaction</h2>

      {error && <p className="form-error">{error}</p>}

      <div className="form-group">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          placeholder="e.g. Grocery shopping"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="amount">Amount ($)</label>
        <input
          id="amount"
          type="number"
          placeholder="0.00"
          min="0"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="type">Type</label>
        <select id="type" value={type} onChange={(e) => setType(e.target.value)}>
          <option value="Expense">Expense</option>
          <option value="Income">Income</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="category">Category</label>
        <input
          id="category"
          type="text"
          placeholder="e.g. Food, Rent, Salary"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="date">Date (optional)</label>
        <input
          id="date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      <button type="submit" className="btn btn-primary">
        Add Transaction
      </button>
    </form>
  );
};

export default TransactionForm;
