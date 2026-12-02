import { expenseStore } from "@/entities/expense/model/store";
import { ExpensesTable } from "@/widgets/expenses-table";
import { observer } from "mobx-react-lite";
import { useEffect } from "react";

const ExpensesPage = observer(() => {
  useEffect(() => {
    void expenseStore.load();
  }, []);

  return (
    <ExpensesTable
      expenses={expenseStore.items}
      loading={expenseStore.isLoading}
      onEdit={() => {}}
      onRemove={() => {}}
    />
  );
});

export default ExpensesPage;