import {
  habitStore,
  mapHabitFormToDto,
  validateCreateHabit,
  type HabitFormValues,
} from "@/entities/habit";
import { useState } from "react";

export const useAddHabitSubmit = (onSuccess: () => void) => {
  const [submitting, setSubmitting] = useState(false);
  const submit = async (values: HabitFormValues) => {
    const dto = mapHabitFormToDto(values);
    const domainErrors = validateCreateHabit(dto);
    if (domainErrors) return { ok: false as const, fieldErrors: domainErrors };
    setSubmitting(true);
    try {
      await habitStore.add(dto);
      onSuccess();
      return { ok: true as const };
    } catch {
      return { ok: false as const, error: "Не удалось добавить привычку" };
    } finally {
      setSubmitting(false);
    }
  };
  return { submit, submitting };
};
