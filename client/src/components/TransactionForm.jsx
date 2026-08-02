import { useState } from "react";
import API from "../api/axios";

const TransactionForm = ({ onTransactionAdded }) => {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("Expense");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const trimmedTitle = title.trim();
    const trimmedCategory = category.trim();
    const parsedAmount = parseFloat(amount);

    if (!trimmedTitle || !trimmedCategory || isNaN(parsedAmount)) {
      setError("Please fill in all required fields with valid values.");
      return;
    }

    if (parsedAmount <= 0) {
      setError("Amount must be greater than zero.");
      return;
    }

    try {
      setIsSubmitting(true);
      await API.post("/transactions", {
        title: trimmedTitle,
        amount: parsedAmount,
        type,
        category: trimmedCategory,
        date: date || undefined,
      });

      setTitle("");
      setAmount("");
      setType("Expense");
      setCategory("");
      setDate("");

      onTransactionAdded();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add transaction.");
    } finally {
      setIsSubmitting(false);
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
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="amount">Amount ($)</label>
        <input
          id="amount"
          type="number"
          placeholder="0.00"
          min="0.01"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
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
          required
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

      <button type="submit" className="btn btn-primary btn-full" disabled={isSubmitting}>
        {isSubmitting ? "Adding..." : "Add Transaction"}
      </button>
    </form>
  );
};

export default TransactionForm;

