import type { HabitCompletion } from "../model/types";
import { formatDateISO } from "./week-range";

/** Совпадает с глубиной загрузки completions в store. */
export const STREAK_HISTORY_DAYS = 400;

function addDaysISO(iso: string, delta: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  date.setDate(date.getDate() + delta);
  return formatDateISO(date);
}

export function calculateHabitStreak(
  completions: HabitCompletion[],
  asOf = new Date(),
): { streak: number; streakBroken: boolean } {
  const byDate = new Map(completions.map((c) => [c.date, c.status]));
  const today = formatDateISO(asOf);
  const todayStatus = byDate.get(today);
  if (todayStatus === "missed") {
    return { streak: 0, streakBroken: true };
  }
  let cursor = todayStatus === "done" ? today : addDaysISO(today, -1);
  let streak = 0;
  while (
    streak < STREAK_HISTORY_DAYS &&
    byDate.get(cursor) === "done"
  ) {
    streak++;
    cursor = addDaysISO(cursor, -1);
  }
  return { streak, streakBroken: false };
}
