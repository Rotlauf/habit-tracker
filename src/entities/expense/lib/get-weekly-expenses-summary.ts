import { addDaysISO, formatDateISO } from "@/shared/lib/date";
import type { Expense } from "../model/types";

const WEEK_DAYS = 7;

export type WeeklyExpensesSummary = {
  total: number;
  previousTotal: number;
  /** null, когда за прошлую неделю трат не было и сравнивать не с чем. */
  changePercent: number | null;
};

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
  const currentFrom = addDaysISO(currentTo, -(WEEK_DAYS - 1));
  const previousTo = addDaysISO(currentTo, -WEEK_DAYS);
  const previousFrom = addDaysISO(currentTo, -(WEEK_DAYS * 2 - 1));

  const total = sumBetween(items, currentFrom, currentTo);
  const previousTotal = sumBetween(items, previousFrom, previousTo);
  const changePercent =
    previousTotal > 0
      ? Math.round(((total - previousTotal) / previousTotal) * 100)
      : null;

  return { total, previousTotal, changePercent };
}
