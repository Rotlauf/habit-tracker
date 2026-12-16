export type HabitStatus = "pending" | "missed" | "done";

export type WeekCompletion = [
  HabitStatus,
  HabitStatus,
  HabitStatus,
  HabitStatus,
  HabitStatus,
  HabitStatus,
  HabitStatus,
]; // [0] = понедельник

export interface Habit {
  id: string;
  title: string;
  created_at: string;
  updated_at: string;
}

export interface HabitFormValues {
  title: string;
}

export interface CreateHabitDto {
  title: string;
}

export interface HabitCompletion {
  habit_id: string;
  date: string; // YYYY-MM-DD
  status: "done" | "missed";
}

export interface HabitWeekView {
  habit: Habit;
  week_completion: WeekCompletion;
  streak: number;
  streakBroken: boolean;
}
