import { HabitBestStreak } from "@/widgets/habit-best-streak";
import { HabitTodayComplition } from "@/widgets/habit-today-completion";
import { RecentExpensesTable } from "@/widgets/recent-expenses";
import styles from "./DashbordPage.module.scss";

export const DashbordPage = () => {
  return (
    <>
      <div className={styles.summary}>
        <HabitBestStreak />
        <HabitTodayComplition />
      </div>
      <RecentExpensesTable />
    </>
  );
};
