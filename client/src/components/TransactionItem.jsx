// ============================================================
// TransactionItem.jsx — A Single Transaction Row
// ------------------------------------------------------------
// This component renders ONE transaction. It's used inside
// TransactionList, which maps over an array and renders one
// TransactionItem for each entry.
//
// Interview tip: Keeping this as its own component makes the
// code reusable and testable. If you wanted to change how a
// single transaction looks, you only edit this one file.
// ============================================================

const TransactionItem = ({ transaction, onDelete }) => {
  // Decide the color based on whether it's income or expense
  const isIncome = transaction.type === "Income";

  // Format the date to a readable string like "May 13, 2026"
  const formattedDate = new Date(transaction.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <div className={`transaction-item ${isIncome ? "income" : "expense"}`}>
      <div className="transaction-info">
        <span className="transaction-title">{transaction.title}</span>
        <span className="transaction-meta">
          {transaction.category} • {formattedDate}
        </span>
      </div>

      <div className="transaction-right">
        <span className={`transaction-amount ${isIncome ? "text-green" : "text-red"}`}>
          {isIncome ? "+" : "-"}${transaction.amount.toFixed(2)}
        </span>
        <button
          className="btn btn-delete"
          onClick={() => onDelete(transaction._id)}
          title="Delete transaction"
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default TransactionItem;
