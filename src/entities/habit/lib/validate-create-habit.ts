import type { CreateHabitDto } from "../model/types";

export function validateCreateHabit(
  dto: CreateHabitDto,
): Partial<Record<keyof CreateHabitDto, string>> | null {
  const errors: Partial<Record<keyof CreateHabitDto, string>> = {};
  if (!dto.title) {
    errors.title = "Укажите название";
  }
  return Object.keys(errors).length ? errors : null;
}
