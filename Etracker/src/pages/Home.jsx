import { Link } from "react-router-dom";

function Home({ transactions }) {
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce(
      (a, b) => a + Number(b.amount),
      0
    );

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce(
      (a, b) => a + Number(b.amount),
      0
    );

  const balance = income - expense;

  return (
    <div>
      <h1>Expense Tracker</h1>

      <h2>Balance ₹{balance}</h2>
      <h3>Income ₹{income}</h3>
      <h3>Expense ₹{expense}</h3>

      <Link to="/add">
        <button>Add</button>
      </Link>

      <Link to="/history">
        <button>History</button>
      </Link>

      <Link to="/balance">
        <button>Balance</button>
      </Link>
    </div>
  );
}

export default Home;