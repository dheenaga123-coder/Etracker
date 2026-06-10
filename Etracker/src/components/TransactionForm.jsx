import { useState } from "react";

function TransactionForm({
  addTransaction,
}) {
  const [text, setText] =
    useState("");
  const [amount, setAmount] =
    useState("");
  const [type, setType] =
    useState("income");
  const [category, setCategory] =
    useState("General");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text || !amount) {
      alert("Fill all fields");
      return;
    }

    addTransaction({
      id: Date.now(),
      text,
      amount: Number(amount),
      type,
      category,
      date:
        new Date().toLocaleDateString(),
    });

    setText("");
    setAmount("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Description"
        value={text}
        onChange={(e) =>
          setText(
            e.target.value
          )
        }
      />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) =>
          setAmount(
            e.target.value
          )
        }
      />

      <select
        value={type}
        onChange={(e) =>
          setType(
            e.target.value
          )
        }
      >
        <option value="income">
          Income
        </option>
        <option value="expense">
          Expense
        </option>
      </select>

      <select
        value={category}
        onChange={(e) =>
          setCategory(
            e.target.value
          )
        }
      >
        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
        <option>Salary</option>
        <option>General</option>
      </select>

      <button>
        Add Transaction
      </button>
    </form>
  );
}

export default TransactionForm;