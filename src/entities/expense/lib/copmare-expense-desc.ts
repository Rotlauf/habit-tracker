import type { Expense } from "../model/types";

export function compareExpenseDesc(a: Expense, b: Expense) {
  const byDate = a.date.localeCompare(b.date);
  if (byDate !== 0) return byDate;
  return (a.created_at ?? "").localeCompare(b.created_at ?? "");
}
