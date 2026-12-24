import { expenseStore, getFiltered } from "@/entities/expense";
import { AddExpenseTrigger } from "@/features/add-expense";
import { ExpenseFilters, useExpenseFilters } from "@/features/filter-expenses";
import { ExpensesTable } from "@/widgets/expenses-table";
import { message } from "antd";
import { observer } from "mobx-react-lite";
import { useEffect } from "react";
import styles from "./ExpensesPage.module.scss";

export const ExpensesPage = observer(() => {
  const { filters, setFilters } = useExpenseFilters();
  useEffect(() => {
    expenseStore
      .ensureLoaded()
      .catch(() => message.error("Не удалось загрузить траты"));
  }, []);

  const filteredExpenses = getFiltered(expenseStore.items, filters);

  return (
    <>
      <div className={styles.header}>
        <h1 className={styles.title}>Расходы</h1>
        <AddExpenseTrigger />
      </div>
      <ExpenseFilters value={filters} onChange={setFilters} />
      <ExpensesTable
        expenses={filteredExpenses}
        loading={expenseStore.isLoading}
      />
    </>
  );
});
