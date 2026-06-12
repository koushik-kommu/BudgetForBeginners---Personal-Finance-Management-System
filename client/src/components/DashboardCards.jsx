// ============================================================
// DashboardCards.jsx — Summary Cards
// ------------------------------------------------------------
// Three simple cards showing Total Income, Total Expenses,
// and the Current Balance. These numbers are calculated in
// the Dashboard page and passed down as props.
//
// Interview tip: This is a good example of a "presentational"
// component — it doesn't fetch data or manage state. It just
// receives props and renders them. This makes it easy to test
// and reuse.
// ============================================================

const DashboardCards = ({ income, expenses, balance }) => {
  return (
    <div className="dashboard-cards">
      <div className="card card-income">
        <h3>Income</h3>
        <p className="card-amount">+${income.toFixed(2)}</p>
      </div>

      <div className="card card-expense">
        <h3>Expenses</h3>
        <p className="card-amount">-${expenses.toFixed(2)}</p>
      </div>

      <div className="card card-balance">
        <h3>Balance</h3>
        <p className="card-amount">${balance.toFixed(2)}</p>
      </div>
    </div>
  );
};

export default DashboardCards;
