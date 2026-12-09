import { AddExpenseTrigger } from "@/features/add-expense";
import styles from "./RecentExpensesTable.module.scss";
import { useEffect } from "react";
import { expenseStore } from "@/entities/expense";
import { ExpensesTable } from "@/widgets/expenses-table";
import { observer } from "mobx-react-lite";

export const RecentExpensesTable = observer(() => {
  useEffect(() => {
    expenseStore.ensureLoaded();
  }, []);
  return (
    <div className={styles.recentExpenses}>
      <div className={styles.header}>
        <div className={styles.title}>Последние траты</div>
        <AddExpenseTrigger />
      </div>
      <ExpensesTable
        expenses={expenseStore.recentExpenses}
        loading={expenseStore.isLoading}
        withPagination={false}
      />
    </div>
  );
});
