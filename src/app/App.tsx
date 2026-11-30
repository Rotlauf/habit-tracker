import { ExpenseRow } from "@/entities/expense";

const App = () => {
  return (
    <ExpenseRow
      expense={{
        id: "1",
        amount: 200,
        date: "2026-12-06",
        category_id: "food",
        description: "Кино",
        createdAt: new Date().toISOString(),
      }}
      onEdit={() => {}}
      onRemove={() => {}}
    />
  );
};

export default App;
