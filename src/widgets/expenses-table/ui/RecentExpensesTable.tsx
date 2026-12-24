import { expenseStore } from "@/entities/expense";
import { AddExpenseTrigger } from "@/features/add-expense";
import { message } from "antd";
import { observer } from "mobx-react-lite";
import { useEffect } from "react";
import { ExpensesTable } from "./ExpensesTable";
import styles from "./RecentExpensesTable.module.scss";

export const RecentExpensesTable = observer(() => {
  useEffect(() => {
    expenseStore
      .ensureLoaded()
      .catch(() => message.error("Не удалось загрузить траты"));
  }, []);

  return (
    <section className={styles.recentExpenses}>
      <div className={styles.header}>
        <h2 className={styles.title}>Последние траты</h2>
        <AddExpenseTrigger />
      </div>
      <ExpensesTable
        expenses={expenseStore.recentExpenses}
        loading={expenseStore.isLoading}
        withPagination={false}
      />
    </section>
  );
});
