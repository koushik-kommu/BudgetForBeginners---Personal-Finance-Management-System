// ============================================================
// Dashboard.jsx — Main Dashboard Page
// ------------------------------------------------------------
// This is the main screen after login. It:
// 1. Fetches all transactions from the backend
// 2. Calculates totals (income, expenses, balance)
// 3. Composes all the smaller components together
//
// Interview tip: Notice how the Dashboard doesn't do any
// rendering of individual transactions or charts itself.
// It delegates that to child components. This is called
// "component composition" and it keeps each piece small
// and easy to understand.
// ============================================================

import { useState, useEffect, useCallback } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import DashboardCards from "../components/DashboardCards";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";
import SpendingChart from "../components/SpendingChart";

const Dashboard = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  // ---- Fetch all transactions from the backend ----
  // useCallback memoizes this function so it doesn't get
  // re-created on every render. We pass it as a dependency
  // to useEffect below.
  const fetchTransactions = useCallback(async () => {
    try {
      const response = await API.get("/transactions");
      setTransactions(response.data);
    } catch (err) {
      console.error("Failed to fetch transactions:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch transactions when the component first mounts
  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  // ---- Calculate totals using Array.reduce() ----
  // reduce() loops through the array and accumulates a single
  // value. Here we sum up all Income amounts and all Expense amounts.
  const income = transactions
    .filter((t) => t.type === "Income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expenses = transactions
    .filter((t) => t.type === "Expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expenses;

  // ---- Delete a transaction ----
  const handleDelete = async (id) => {
    try {
      await API.delete(`/transactions/${id}`);
      // After deleting, refresh the list
      fetchTransactions();
    } catch (err) {
      console.error("Failed to delete transaction:", err);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="container">
          <p>Loading...</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container">
        {/* Summary cards — income, expenses, balance */}
        <DashboardCards income={income} expenses={expenses} balance={balance} />

        {/* Main content: form on the left, chart + list on the right */}
        <div className="dashboard-grid">
          <div className="dashboard-left">
            <TransactionForm onTransactionAdded={fetchTransactions} />
          </div>

          <div className="dashboard-right">
            <SpendingChart transactions={transactions} />
            <TransactionList
              transactions={transactions}
              onDelete={handleDelete}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
