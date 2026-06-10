import {
  PieChart,
  Pie,
  Tooltip,
  Cell,
} from "recharts";

function ExpenseChart({
  transactions,
}) {
  const data = [
    {
      name: "Income",
      value: transactions
        .filter(
          (t) =>
            t.type === "income"
        )
        .reduce(
          (a, b) =>
            a + b.amount,
          0
        ),
    },
    {
      name: "Expense",
      value: transactions
        .filter(
          (t) =>
            t.type === "expense"
        )
        .reduce(
          (a, b) =>
            a + b.amount,
          0
        ),
    },
  ];

  return (
    <PieChart
      width={300}
      height={300}
    >
      <Pie
        data={data}
        dataKey="value"
        outerRadius={100}
      >
        <Cell fill="green" />
        <Cell fill="red" />
      </Pie>

      <Tooltip />
    </PieChart>
  );
}

export default ExpenseChart;