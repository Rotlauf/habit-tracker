import { habitStore } from "@/entities/habit";
import { AddHabitTrigger } from "@/features/add-habit";
import { HabitsList } from "@/widgets/habits-list";
import { message } from "antd";
import { observer } from "mobx-react-lite";
import { useEffect } from "react";
import styles from "./HabitsPage.module.scss";

export const HabitsPage = observer(() => {
  useEffect(() => {
    habitStore
      .ensureHabitWeekViewsLoaded()
      .catch(() => message.error("Не удалось загрузить привычки"));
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
