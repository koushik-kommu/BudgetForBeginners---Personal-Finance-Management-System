const TransactionItem = ({ transaction, onDelete }) => {
  const isIncome = transaction.type === "Income";

  const formattedDate = new Date(transaction.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  const formattedAmount = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(transaction.amount);

  return (
    <div className={`transaction-item ${isIncome ? "income" : "expense"}`}>
      <div className="transaction-info">
        <span className="transaction-title">{transaction.title}</span>
        <span className="transaction-meta">
          <span className="category-badge">{transaction.category}</span>
          <span className="bullet-separator">•</span>
          <span>{formattedDate}</span>
        </span>
      </div>

      <div className="transaction-right">
        <span className={`transaction-amount ${isIncome ? "text-green" : "text-red"}`}>
          {isIncome ? "+" : "-"}{formattedAmount}
        </span>
        <button
          className="btn btn-delete"
          onClick={() => onDelete(transaction._id)}
          title="Delete transaction"
          aria-label={`Delete transaction ${transaction.title}`}
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default TransactionItem;

