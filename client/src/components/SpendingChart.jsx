import { useMemo } from "react";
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
  const chartData = useMemo(() => {
    const monthlyData = {};

    // Reverse to process chronologically if sorted descending
    const sorted = [...transactions].reverse();

    sorted.forEach((t) => {
      const date = new Date(t.date);
      const monthLabel = date.toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      });

      if (!monthlyData[monthLabel]) {
        monthlyData[monthLabel] = { month: monthLabel, income: 0, expense: 0 };
      }

      if (t.type === "Income") {
        monthlyData[monthLabel].income += t.amount;
      } else {
        monthlyData[monthLabel].expense += t.amount;
      }
    });

    return Object.values(monthlyData);
  }, [transactions]);

  if (chartData.length === 0) {
    return (
      <div className="chart-container">
        <h2>Monthly Overview</h2>
        <div className="chart-empty-box">
          <span className="empty-icon">📊</span>
          <p className="chart-empty">Add some transactions to see your monthly chart.</p>
        </div>
      </div>
    );
  }

  const formatTooltipValue = (value) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(value);

  return (
    <div className="chart-container">
      <h2>Monthly Overview</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
          <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#64748b" }} />
          <YAxis tick={{ fontSize: 12, fill: "#64748b" }} />
          <Tooltip formatter={formatTooltipValue} cursor={{ fill: "rgba(226, 232, 240, 0.4)" }} />
          <Legend />
          <Bar dataKey="income" fill="#10b981" radius={[4, 4, 0, 0]} name="Income" />
          <Bar dataKey="expense" fill="#ef4444" radius={[4, 4, 0, 0]} name="Expenses" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SpendingChart;

