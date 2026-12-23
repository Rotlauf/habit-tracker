import type {
  Habit,
  HabitCompletion,
  HabitWeekView,
  WeekCompletion,
} from "../model/types";
import { calculateHabitStreak } from "./calculate-habit-streak";
import type { WeekRange } from "./week-range";
import { formatDateISO, weekDayIndexFromDateString } from "./week-range";

export function buildHabitWeekViews(
  habits: Habit[],
  completions: HabitCompletion[],
  weekRange: WeekRange,
): HabitWeekView[] {
  const habitWeekViews: HabitWeekView[] = [];
  for (const habit of habits) {
    const weekCompletion: WeekCompletion = Array(7).fill(
      "pending",
    ) as WeekCompletion;
    const weekStart = formatDateISO(weekRange.startDate);
    const weekEnd = formatDateISO(weekRange.endDate);
    for (const completion of completions) {
      if (
        completion.habit_id === habit.id &&
        completion.date >= weekStart &&
        completion.date <= weekEnd
      ) {
        weekCompletion[weekDayIndexFromDateString(completion.date)] =
          completion.status;
      }
    }
    const habitCompletions = completions.filter(
      (completion) => completion.habit_id === habit.id,
    );
    const { streak, streakBroken } = calculateHabitStreak(habitCompletions);

    habitWeekViews.push({
      habit,
      week_completion: weekCompletion,
      streak,
      streakBroken,
    });
  }
  return habitWeekViews;
}
