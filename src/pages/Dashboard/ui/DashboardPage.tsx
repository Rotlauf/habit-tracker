import { RecentExpensesTable } from "@/widgets/expenses-table";
import { HabitBestStreak } from "@/widgets/habit-best-streak";
import { HabitTodayCompletion } from "@/widgets/habit-today-completion";
import { WeeklyExpenses } from "@/widgets/weekly-expenses";
import styles from "./DashboardPage.module.scss";

export const DashboardPage = () => {
  return (
    <>
      <h1 className="visually-hidden">Обзор</h1>
      <div className={styles.summary}>
        <WeeklyExpenses />
        <HabitBestStreak />
        <HabitTodayCompletion />
      </div>
      <RecentExpensesTable />
    </>
  );
};
