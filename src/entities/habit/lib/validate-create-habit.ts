import type { CreateHabitDto } from "../model/types";
import { MAX_TITLE_LENGTH } from "../model/constants";

export function validateCreateHabit(
  dto: CreateHabitDto,
): Partial<Record<keyof CreateHabitDto, string>> | null {
  const errors: Partial<Record<keyof CreateHabitDto, string>> = {};
  if (!dto.title) {
    errors.title = "Укажите название";
  } else if (dto.title.length > MAX_TITLE_LENGTH) {
    errors.title = `Не больше ${MAX_TITLE_LENGTH} символов`;
  }
  return Object.keys(errors).length ? errors : null;
}
