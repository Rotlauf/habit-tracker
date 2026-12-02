import { getFiltered, type ExpenseFiltersType } from "@/entities/expense";
import { expenseStore } from "@/entities/expense/model/store";
import { useExpenseFilters } from "@/features/filter-expenses";
import { ExpenseFilters } from "@/features/filter-expenses/ui/ExpenseFilters";
import { ExpensesTable } from "@/widgets/expenses-table";
import { observer } from "mobx-react-lite";
import { useEffect, useMemo } from "react";

const ExpensesPage = observer(() => {
  const { filters, setFilters } = useExpenseFilters();
  useEffect(() => {
    void expenseStore.load();
  }, []);

  const filteredExpenses = useMemo(() => {
    return getFiltered(expenseStore.items, filters);
  }, [expenseStore.items, filters]);

  return (
    <div className="container">
      <ExpenseFilters
        value={filters as ExpenseFiltersType}
        onChange={setFilters}
      />
      <ExpensesTable
        expenses={filteredExpenses}
        loading={expenseStore.isLoading}
        onEdit={() => {}}
        onRemove={() => {}}
      />
    </div>
  );
});

export default ExpensesPage;
