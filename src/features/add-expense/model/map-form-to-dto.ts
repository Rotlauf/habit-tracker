import type { CreateExpenseDto } from "@/entities/expense";
import dayjs from "dayjs";
import type { AddExpenseFormValues } from "./add-expense-form.types";

export function mapAddExpenseFormToDto(
  values: AddExpenseFormValues,
): CreateExpenseDto {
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
