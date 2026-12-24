import { expenseStore } from "@/entities/expense";
import { validateCreateExpense } from "@/entities/expense/lib/validate-create-expense";
import { mapFormToDto } from "@/entities/expense/lib/map-expense-form-to-dto";
import type { ExpenseFormValues } from "@/entities/expense";
import { useState } from "react";

type UpdateExpenseSubmitProps = {
  expenseId: string;
  onSuccess?: () => void;
};

export function useUpdateExpenseSubmit({
  expenseId,
  onSuccess,
}: UpdateExpenseSubmitProps) {
  const [submitting, setSubmitting] = useState(false);
  const submit = async (values: ExpenseFormValues) => {
    const dto = mapFormToDto(values);
    const domainErrors = validateCreateExpense(dto);
    if (domainErrors) return { ok: false as const, fieldErrors: domainErrors };
    setSubmitting(true);
    try {
      await expenseStore.update(expenseId, dto);
      onSuccess?.();
      return { ok: true as const };
    } catch {
      return { ok: false as const, error: "Не удалось обновить трату" };
    } finally {
      setSubmitting(false);
    }
  };
  return { submit, submitting };
}
