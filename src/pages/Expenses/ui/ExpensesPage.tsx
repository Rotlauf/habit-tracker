import { getFiltered } from "@/entities/expense";
import { expenseStore } from "@/entities/expense";
import { AddExpenseTrigger } from "@/features/add-expense";
import { useExpenseFilters, ExpenseFilters } from "@/features/filter-expenses";
import { ExpensesTable } from "@/widgets/expenses-table";
import { observer } from "mobx-react-lite";
import { useEffect } from "react";
import styles from "./ExpensesPage.module.scss";
import { Header } from "@/widgets/header";

const ExpensesPage = observer(() => {
  const { filters, setFilters } = useExpenseFilters();
  useEffect(() => {
    expenseStore.ensureLoaded();
  }, []);

  const filteredExpenses = getFiltered(expenseStore.items, filters);

  return (
    <>
      <Header />
      <div className="container">
        <div className={styles.header}>
          <h1 className={styles.title}>Расходы</h1>
          <AddExpenseTrigger />
        </div>
        <ExpenseFilters value={filters} onChange={setFilters} />
        <ExpensesTable
          expenses={filteredExpenses}
          loading={expenseStore.isLoading}
          onEdit={() => {}}
          onRemove={() => {}}
        />
      </div>
    </>
  );
});

export default ExpensesPage;
