import { Link } from "react-router-dom";
import Balance from "../components/Balance";

function BalancePage({ transactions }) {
  return (
    <div>
      <Link to="/">
        <button>⬅ Back</button>
      </Link>

      <Balance transactions={transactions} />
    </div>
  );
}

export default BalancePage;