// ============================================================
// TransactionList.jsx — List of All Transactions
// ------------------------------------------------------------
// Maps over the transactions array and renders a
// TransactionItem for each one. If there are no transactions,
// it shows a friendly message instead of an empty screen.
// ============================================================

import TransactionItem from "./TransactionItem";

const TransactionList = ({ transactions, onDelete }) => {
  if (transactions.length === 0) {
    return (
      <div className="transaction-list-empty">
        <p>No transactions yet. Add one above!</p>
      </div>
    );
  }

  return (
    <div className="transaction-list">
      <h2>Recent Transactions</h2>
      {transactions.map((transaction) => (
        <TransactionItem
          key={transaction._id}
          transaction={transaction}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default TransactionList;
