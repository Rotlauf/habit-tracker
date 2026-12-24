import { habitStore, type HabitFormValues } from "@/entities/habit";
import { mapHabitFormToDto } from "@/entities/habit/lib/map-habit-form-to-dto";
import { validateCreateHabit } from "@/entities/habit/lib/validate-create-habit";
import { useState } from "react";

interface UseUpdateHabitSubmitProps {
  id: string;
  onSuccess?: () => void;
}

export function useUpdateHabitSubmit({
  id,
  onSuccess,
}: UseUpdateHabitSubmitProps) {
  const [submitting, setSubmitting] = useState(false);
  const submit = async (values: HabitFormValues) => {
    const dto = mapHabitFormToDto(values);
    const domainErrors = validateCreateHabit(dto);
    if (domainErrors) return { ok: false as const, fieldErrors: domainErrors };
    setSubmitting(true);
    try {
      await habitStore.update(id, dto);
      onSuccess?.();
      return { ok: true as const };
    } catch {
      return { ok: false as const, error: "Не удалось обновить привычку" };
    } finally {
      setSubmitting(false);
    }
  };
  return {
    submit,
    submitting,
  };
}