import {
  expenseStore,
  mapFormToDto,
  validateCreateExpense,
  type ExpenseFormValues,
} from "@/entities/expense";
import { useState } from "react";

export function useAddExpenseSubmit(onSuccess: () => void) {
  const [submitting, setSubmitting] = useState(false);
  const submit = async (values: ExpenseFormValues) => {
    const dto = mapFormToDto(values);
    const domainErrors = validateCreateExpense(dto);
    if (domainErrors) return { ok: false as const, fieldErrors: domainErrors };
    setSubmitting(true);
    try {
      await expenseStore.add(dto);
      onSuccess();
      return { ok: true as const };
    } catch {
      return { ok: false as const, error: "Не удалось добавить трату" };
    } finally {
      setSubmitting(false);
    }
  };
  return { submit, submitting };
}
