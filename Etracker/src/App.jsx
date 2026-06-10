import { Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

import Home from "./pages/Home";
import AddTransaction from "./pages/AddTransaction";
import History from "./pages/History";
import BalancePage from "./pages/BalancePage";
import ChartPage from "./pages/ChartPage";

function App() {
  const [transactions, setTransactions] =
    useState([]);

  useEffect(() => {
    const data = JSON.parse(
      localStorage.getItem("transactions")
    );

    if (data) {
      setTransactions(data);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "transactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  const addTransaction = (
    transaction
  ) => {
    setTransactions((prev) => [
      ...prev,
      transaction,
    ]);
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) =>
      prev.filter(
        (item) => item.id !== id
      )
    );
  };

  const income = transactions
    .filter(
      (item) =>
        item.type === "income"
    )
    .reduce(
      (total, item) =>
        total +
        Number(item.amount),
      0
    );

  const expense = transactions
    .filter(
      (item) =>
        item.type === "expense"
    )
    .reduce(
      (total, item) =>
        total +
        Number(item.amount),
      0
    );

  const balance =
    income - expense;

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Home
            transactions={
              transactions
            }
            income={income}
            expense={expense}
            balance={balance}
          />
        }
      />

      <Route
        path="/add"
        element={
          <AddTransaction
            addTransaction={
              addTransaction
            }
            income={income}
            expense={expense}
            balance={balance}
          />
        }
      />

      <Route
        path="/history"
        element={
          <History
            transactions={
              transactions
            }
            deleteTransaction={
              deleteTransaction
            }
            income={income}
            expense={expense}
            balance={balance}
          />
        }
      />

      <Route
        path="/balance"
        element={
          <BalancePage
            transactions={
              transactions
            }
            income={income}
            expense={expense}
            balance={balance}
          />
        }
      />

      <Route
        path="/chart"
        element={
          <ChartPage
            transactions={
              transactions
            }
            income={income}
            expense={expense}
            balance={balance}
          />
        }
      />
    </Routes>
  );
}

export default App;