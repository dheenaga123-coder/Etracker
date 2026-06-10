function TransactionList({
  transactions,
  deleteTransaction,
}) {
  return (
    <div>
      <h2>History</h2>

      {transactions.map(
        (item) => (
          <div
            key={item.id}
            className={`card ${item.type}`}
          >
            <div>
              <h4>
                {item.text}
              </h4>

              <p>
                ₹{item.amount}
              </p>

              <small>
                {item.category}
              </small>

              <br />

              <small>
                {item.date}
              </small>
            </div>

            <button
              onClick={() =>
                deleteTransaction(
                  item.id
                )
              }
            >
              ❌
            </button>
          </div>
        )
      )}
    </div>
  );
}

export default TransactionList;