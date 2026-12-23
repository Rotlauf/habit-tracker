import { formatDateISO } from "@/entities/habit";
import type { Expense } from "../model/types";

const WEEK_DAYS = 7;

export type WeeklyExpensesSummary = {
  total: number;
  previousTotal: number;
  /** null, когда за прошлую неделю трат не было и сравнивать не с чем. */
  changePercent: number | null;
};

function shiftDays(date: Date, delta: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + delta);
}

function sumBetween(items: Expense[], from: string, to: string): number {
  return items.reduce((sum, item) => {
    const date = item.date.slice(0, 10);
    return date >= from && date <= to ? sum + item.amount : sum;
  }, 0);
}

export function getWeeklyExpensesSummary(
  items: Expense[],
  asOf = new Date(),
): WeeklyExpensesSummary {
  const currentTo = formatDateISO(asOf);
  const currentFrom = formatDateISO(shiftDays(asOf, -(WEEK_DAYS - 1)));
  const previousTo = formatDateISO(shiftDays(asOf, -WEEK_DAYS));
  const previousFrom = formatDateISO(shiftDays(asOf, -(WEEK_DAYS * 2 - 1)));

  const total = sumBetween(items, currentFrom, currentTo);
  const previousTotal = sumBetween(items, previousFrom, previousTo);
  const changePercent =
    previousTotal > 0
      ? Math.round(((total - previousTotal) / previousTotal) * 100)
      : null;

  return { total, previousTotal, changePercent };
}
