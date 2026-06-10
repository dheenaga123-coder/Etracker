import { Link } from "react-router-dom";
import TransactionForm from "../components/TransactionForm";

function AddTransaction({
  addTransaction,
}) {
  return (
    <div>
      <Link to="/">
        <button>⬅ Back</button>
      </Link>

      <h1>Add Transaction</h1>

      <TransactionForm
        addTransaction={addTransaction}
      />
    </div>
  );
}

export default AddTransaction;