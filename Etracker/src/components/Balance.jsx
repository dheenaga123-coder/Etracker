function Balance({ transactions }) {
  const income = transactions
    .filter((item) => item.type === "income")
    .reduce((total, item) => total + Number(item.amount), 0);

  const expense = transactions
    .filter((item) => item.type === "expense")
    .reduce((total, item) => total + Number(item.amount), 0);

  const balance = income - expense;

  return (
    <div className="balance-box">
      <h2>💰 Balance: ₹{balance}</h2>

      <h3 className="income-text">
        ✅ Income: ₹{income}
      </h3>

      <h3 className="expense-text">
        ❌ Expense: ₹{expense}
      </h3>

      <h4>
        📊 Total Transactions:
        {transactions.length}
      </h4>
    </div>
  );
}

export default Balance;