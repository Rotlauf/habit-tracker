import type {
  Habit,
  HabitCompletion,
  HabitWeekView,
  WeekCompletion,
} from "../model/types";
import type { WeekRange } from "./week-range";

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
    for (const completion of completions) {
      if (
        new Date(completion.date) >= weekRange.startDate &&
        new Date(completion.date) <= weekRange.endDate
      ) {
        if (completion.habit_id === habit.id) {
          weekCompletion[new Date(completion.date).getDay()] =
            completion.status;
        }
      }
    }
    habitWeekViews.push({
      habit,
      week_completion: weekCompletion,
      streak: 0,
      streakBroken: false,
    });
  }
  return habitWeekViews;
}
