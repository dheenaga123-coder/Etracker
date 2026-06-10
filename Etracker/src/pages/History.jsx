import { Link } from "react-router-dom";

function History() {
  return (
    <div>
      <Link to="/">
        <button>⬅ Back</button>
      </Link>

      <h2>
        Transaction History
      </h2>
    </div>
  );
}

export default History;