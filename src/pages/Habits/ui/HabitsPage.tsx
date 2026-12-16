import { habitStore } from "@/entities/habit";
import { observer } from "mobx-react-lite";
import { useEffect } from "react";
import styles from "./HabitsPage.module.scss";
import { AddHabitTrigger } from "@/features/add-habit";
import { HabitsList } from "@/widgets/habits-list";

export const HabitsPage = observer(() => {
  useEffect(() => {
    habitStore.ensureHabitWeekViewsLoaded();
  }, []);

  return (
    <>
      <div className={styles.header}>
        <h1 className={styles.title}>Привычки</h1>
        <AddHabitTrigger />
      </div>

      <HabitsList
        items={habitStore.habitWeekViews}
        isLoading={habitStore.isHabitWeekViewsLoading}
      />
    </>
  );
});
