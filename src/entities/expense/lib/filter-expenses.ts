import type { Expense, ExpenseFiltersType } from "../model/types";

const matchesPeriod = (expense: Expense, period: [Date, Date] | null) => {
  if (!period) return true;
  return (
    new Date(expense.date) >= period[0] && new Date(expense.date) <= period[1]
  );
};

const matchesCategory = (expense: Expense, categoryId: string | undefined) => {
  if (!categoryId) return true;
  return expense.category_id === categoryId;
};

const matchesQuery = (expense: Expense, query: string | undefined) => {
  if (!query) return true;
  return expense.description?.includes(query);
};

export const getFiltered = (items: Expense[], filters: ExpenseFiltersType) => {
  return items
    .filter((e) => matchesPeriod(e, filters.period))
    .filter((e) => matchesCategory(e, filters.categoryId))
    .filter((e) => matchesQuery(e, filters.query))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};