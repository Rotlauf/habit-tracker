import type { ExpenseFormValues } from "../model/expense-form.types";
import type { Expense } from "../model/types";
import dayjs from "dayjs";

export function mapExpenseToFormValues(expense: Expense): ExpenseFormValues {
  return {
    id: expense.id,
    amount: expense.amount,
    date: dayjs(expense.date),
    category_id: expense.category_id,
    description: expense.description,
  };
}
