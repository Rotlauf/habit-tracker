import type { HabitWeekView } from "../model/types";

export type BestStreak = {
  streak: number;
  habitTitle: string | null;
};

export function getBestStreak(views: HabitWeekView[]): BestStreak {
  let streak = 0;
  let habitTitle: string | null = null;

  for (const view of views) {
    if (view.streakBroken) continue;
    if (view.streak > streak) {
      streak = view.streak;
      habitTitle = view.habit.title;
    }
  }

  return { streak, habitTitle };
}

export function formatStreakUnit(count: number): string {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return "день";
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return "дня";
  }
  return "дней";
}