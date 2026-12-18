import { countComplitedToday, habitStore } from "@/entities/habit";
import { StatCard } from "@/shared/ui/stat-card";
import { Progress, Skeleton } from "antd";
import { observer } from "mobx-react-lite";
import { useEffect } from "react";
import styles from "./HabitTodayComplition.module.scss";

export const HabitTodayComplition = observer(() => {
  useEffect(() => {
    habitStore.ensureHabitWeekViewsLoaded();
  }, []);

  const total = habitStore.habitWeekViews.length;
  const done = countComplitedToday(habitStore.habitWeekViews);
  const percent = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <StatCard title="Привычки выполнено">
      {habitStore.isHabitWeekViewsLoading ? (
        <Skeleton active paragraph={{ rows: 1 }} />
      ) : (
        <div className={styles.layout}>
          <div className={styles.textBlock}>
            <StatCard.Value>
              {done} / {total}
            </StatCard.Value>
            <StatCard.Sub>
              {percent < 50
                ? "Скоро все будет!"
                : percent < 100
                  ? "Ещё немного до цели"
                  : "Вы достигли цели!"}
            </StatCard.Sub>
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
