export interface Expense {
  id: string;
  amount: number;
  date: string;
  category_id: CategoryId;
  description?: string;
  created_at: string;
}

export interface CreateExpenseDto {
  amount: number;
  date: string;
  category_id: CategoryId;
  description?: string;
}

export interface ExpenseFilter {
  category_id: CategoryId | null;
  from: string | null;
  to: string | null;
}

export type ExpenseFiltersType = {
  period: [Date, Date] | null;
  categoryId: string | undefined;
  query: string | undefined;
};

export const EXPENSE_CATEGORIES = [
  { id: "food", label: "Продукты" },
  { id: "transport", label: "Транспорт" },
  { id: "cafe", label: "Кафе" },
] as const;

export type CategoryId = (typeof EXPENSE_CATEGORIES)[number]["id"];
