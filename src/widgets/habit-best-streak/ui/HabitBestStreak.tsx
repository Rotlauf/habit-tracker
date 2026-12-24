import { formatStreakUnit, getBestStreak, habitStore } from "@/entities/habit";
import { StatCard, StatCardSub, StatCardValue } from "@/shared/ui/stat-card";
import { message, Skeleton } from "antd";
import { observer } from "mobx-react-lite";
import { useEffect } from "react";

export const HabitBestStreak = observer(() => {
  useEffect(() => {
    habitStore
      .ensureHabitWeekViewsLoaded()
      .catch(() => message.error("Не удалось загрузить привычки"));
  }, []);

  const { streak } = getBestStreak(habitStore.habitWeekViews);

  return (
    <StatCard title="Лучший streak">
      {habitStore.isHabitWeekViewsLoading ? (
        <Skeleton active paragraph={{ rows: 1 }} />
      ) : (
        <>
          <StatCardValue>
            {streak} {formatStreakUnit(streak)}
          </StatCardValue>
          <StatCardSub>Личный рекорд — так держать!</StatCardSub>
        </>
      )}
    </StatCard>
  );
});
