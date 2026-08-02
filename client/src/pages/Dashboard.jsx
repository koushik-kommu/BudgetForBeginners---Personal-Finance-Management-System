import { useState, useEffect, useCallback, useMemo } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import DashboardCards from "../components/DashboardCards";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";
import SpendingChart from "../components/SpendingChart";

const Dashboard = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTransactions = useCallback(async () => {
    setError("");
    try {
      const response = await API.get("/transactions");
      setTransactions(response.data);
    } catch (err) {
      console.error("Failed to fetch transactions:", err);
      setError("Failed to load transactions. Please refresh or try again later.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  // Memoize summary totals to optimize performance
  const { income, expenses, balance } = useMemo(() => {
    const inc = transactions
      .filter((t) => t.type === "Income")
      .reduce((sum, t) => sum + t.amount, 0);

    const exp = transactions
      .filter((t) => t.type === "Expense")
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      income: inc,
      expenses: exp,
      balance: inc - exp,
    };
  }, [transactions]);

  const handleDelete = async (id) => {
    setError("");
    try {
      await API.delete(`/transactions/${id}`);
      fetchTransactions();
    } catch (err) {
      console.error("Failed to delete transaction:", err);
      setError(err.response?.data?.message || "Failed to delete transaction.");
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="container loading-container">
          <div className="spinner"></div>
          <p>Loading your dashboard...</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container">
        {error && <div className="alert alert-error">{error}</div>}

        <DashboardCards income={income} expenses={expenses} balance={balance} />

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

