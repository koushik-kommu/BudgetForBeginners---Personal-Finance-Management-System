// ============================================================
// SpendingChart.jsx — Monthly Income vs Expense Bar Chart
// ------------------------------------------------------------
// Uses Recharts to display a simple bar chart showing how
// much money came in (income) vs went out (expenses) each
// month. We process the raw transactions into monthly totals
// before passing them to the chart.
//
// Interview tip: Recharts uses a declarative API — you describe
// WHAT you want (a bar chart with these bars) and Recharts
// handles HOW to draw it. This is the same philosophy as React.
// ============================================================

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const SpendingChart = ({ transactions }) => {
  // ---- Step 1: Group transactions by month ----
  // We create an object like:
  // { "Jan 2026": { income: 5000, expense: 1200 }, ... }
  const monthlyData = {};

  transactions.forEach((t) => {
    const date = new Date(t.date);
    // Create a label like "Jan 2026"
    const monthLabel = date.toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });

    // Initialize the month if we haven't seen it yet
    if (!monthlyData[monthLabel]) {
      monthlyData[monthLabel] = { month: monthLabel, income: 0, expense: 0 };
    }

    // Add the amount to the right bucket
    if (t.type === "Income") {
      monthlyData[monthLabel].income += t.amount;
    } else {
      monthlyData[monthLabel].expense += t.amount;
    }
  });

  // Convert the object to an array (Recharts needs an array)
  const chartData = Object.values(monthlyData);

  // If there's no data, show a message instead of an empty chart
  if (chartData.length === 0) {
    return (
      <div className="chart-container">
        <h2>Monthly Overview</h2>
        <p className="chart-empty">Add some transactions to see your chart.</p>
      </div>
    );
  }

  return (
    <div className="chart-container">
      <h2>Monthly Overview</h2>
      {/* ResponsiveContainer makes the chart resize with the window */}
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />
          {/* Green bars for income, red-ish bars for expenses */}
          <Bar dataKey="income" fill="#16a34a" name="Income" />
          <Bar dataKey="expense" fill="#dc2626" name="Expenses" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SpendingChart;
