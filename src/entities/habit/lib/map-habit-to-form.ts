import type { Habit, HabitFormValues } from "../model/types";

export function mapHabitToFormValues(habit: Habit): HabitFormValues {
  return {
    title: habit.title,
  };
}
