import { formatStreakUnit, getBestStreak, habitStore } from "@/entities/habit";
import { StatCard } from "@/shared/ui/stat-card";
import { Skeleton } from "antd";
import { observer } from "mobx-react-lite";
import { useEffect } from "react";

export const HabitBestStreak = observer(() => {
  useEffect(() => {
    habitStore.ensureHabitWeekViewsLoaded();
  }, []);

  const { streak } = getBestStreak(habitStore.habitWeekViews);

  return (
    <StatCard title="Лучший streak">
      {habitStore.isHabitWeekViewsLoading ? (
        <Skeleton active paragraph={{ rows: 1 }} />
      ) : (
        <>
          <StatCard.Value>
            {streak} {formatStreakUnit(streak)}
          </StatCard.Value>
          <StatCard.Sub>Личный рекорд — так держать!</StatCard.Sub>
        </>
      )}
    </StatCard>
  );
});