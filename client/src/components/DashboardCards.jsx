const DashboardCards = ({ income, expenses, balance }) => {
  const formatCurrency = (val) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(Math.abs(val));

  return (
    <div className="dashboard-cards">
      <div className="card card-income">
        <div className="card-header">
          <h3>Total Income</h3>
          <span className="card-icon">📈</span>
        </div>
        <p className="card-amount">+{formatCurrency(income)}</p>
      </div>

      <div className="card card-expense">
        <div className="card-header">
          <h3>Total Expenses</h3>
          <span className="card-icon">📉</span>
        </div>
        <p className="card-amount">-{formatCurrency(expenses)}</p>
      </div>

      <div className="card card-balance">
        <div className="card-header">
          <h3>Net Balance</h3>
          <span className="card-icon">💳</span>
        </div>
        <p className={`card-amount ${balance < 0 ? "negative" : ""}`}>
          {balance < 0 ? "-" : ""}{formatCurrency(balance)}
        </p>
      </div>
    </div>
  );
};

export default DashboardCards;

