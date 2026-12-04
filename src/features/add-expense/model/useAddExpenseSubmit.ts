import { expenseStore } from "@/entities/expense";
import { validateCreateExpense } from "@/entities/expense/lib/validate-create-expense";
import { mapAddExpenseFormToDto } from "./map-form-to-dto";
import type { AddExpenseFormValues } from "./add-expense-form.types";
import { useState } from "react";

export function useAddExpenseSubmit(onSuccess: () => void) {
  const [submitting, setSubmitting] = useState(false);
  const submit = async (values: AddExpenseFormValues) => {
    const dto = mapAddExpenseFormToDto(values);
    const domainErrors = validateCreateExpense(dto);
    if (domainErrors) return { ok: false, fieldErrors: domainErrors };
    setSubmitting(true);
    try {
      await expenseStore.add(dto);
      onSuccess();
      return { ok: true as const };
    } catch {
      return { ok: false as const };
    } finally {
      setSubmitting(false);
    }
  };
  return { submit, submitting };
}
