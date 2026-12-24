import {
  formatDateISO,
  weekDayIndexFromDateString,
  type WeekRange,
} from "@/shared/lib/date";
import type {
  Habit,
  HabitCompletion,
  HabitWeekView,
  WeekCompletion,
} from "../model/types";
import { calculateHabitStreak } from "./calculate-habit-streak";

export function buildHabitWeekViews(
  habits: Habit[],
  completions: HabitCompletion[],
  weekRange: WeekRange,
): HabitWeekView[] {
  const weekStart = formatDateISO(weekRange.startDate);
  const weekEnd = formatDateISO(weekRange.endDate);

  return habits.map((habit) => {
    const habitCompletions = completions.filter(
      (completion) => completion.habit_id === habit.id,
    );
    const weekCompletion = Array(7).fill("pending") as WeekCompletion;
    for (const completion of habitCompletions) {
      if (completion.date >= weekStart && completion.date <= weekEnd) {
        weekCompletion[weekDayIndexFromDateString(completion.date)] =
          completion.status;
      }
    }
    const { streak, streakBroken } = calculateHabitStreak(habitCompletions);

    return {
      habit,
      week_completion: weekCompletion,
      streak,
      streakBroken,
    };
  });
}
