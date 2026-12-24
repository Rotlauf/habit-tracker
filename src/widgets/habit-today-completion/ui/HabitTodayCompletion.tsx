import { countCompletedToday, habitStore } from "@/entities/habit";
import { StatCard, StatCardSub, StatCardValue } from "@/shared/ui/stat-card";
import { message, Progress, Skeleton } from "antd";
import { observer } from "mobx-react-lite";
import { useEffect } from "react";
import styles from "./HabitTodayCompletion.module.scss";

export const HabitTodayCompletion = observer(() => {
  useEffect(() => {
    habitStore
      .ensureHabitWeekViewsLoaded()
      .catch(() => message.error("Не удалось загрузить привычки"));
  }, []);

  const total = habitStore.habitWeekViews.length;
  const done = countCompletedToday(habitStore.habitWeekViews);
  const percent = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <StatCard title="Привычки выполнено">
      {habitStore.isHabitWeekViewsLoading ? (
        <Skeleton active paragraph={{ rows: 1 }} />
      ) : (
        <div className={styles.layout}>
          <div className={styles.textBlock}>
            <StatCardValue>
              {done} / {total}
            </StatCardValue>
            <StatCardSub>
              {percent < 50
                ? "Скоро все будет!"
                : percent < 100
                  ? "Ещё немного до цели"
                  : "Вы достигли цели!"}
            </StatCardSub>
          </div>
          <Progress
            type="circle"
            percent={percent}
            format={() => `${percent}%`}
            size={72}
            strokeWidth={5}
            strokeColor="var(--nav-link-active)"
            styles={{
              indicator: {
                fontWeight: 700,
              },
            }}
          />
        </div>
      )}
    </StatCard>
  );
});
