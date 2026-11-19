export interface Expense {
  id: string;
  amount: number;
  date: string;
  categoryId: CategoryId;
  description?: string;
  createdAt: string;
}

export interface CreateExpenseDto {
  amount: number;
  date: string;
  categoryId: CategoryId;
  description?: string;
}

export interface ExpenseFilter {
  categoryId: CategoryId | null;
  from: string | null;
  to: string | null;
}

export const EXPENSE_CATEGORIES = [
  { id: "food", label: "Продукты" },
  { id: "transport", label: "Транспорт" },
  { id: "cafe", label: "Кафе" },
] as const;

export type CategoryId = (typeof EXPENSE_CATEGORIES)[number]["id"];
