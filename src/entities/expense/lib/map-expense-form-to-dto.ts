import dayjs from "dayjs";
import type { ExpenseFormValues } from "../model/expense-form.types";
import type { CreateExpenseDto } from "../model/types";

export function mapFormToDto(values: ExpenseFormValues): CreateExpenseDto {
  if (values.date == null) {
    throw new Error("date is required");
  }

  return {
    amount: values.amount!,
    category_id: values.category_id!,
    date: dayjs(values.date).format("YYYY-MM-DD"),
    description: values.description?.trim() || undefined,
  };
}
