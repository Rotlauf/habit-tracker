import { MAX_DESCRIPTION_LENGTH } from "../model/constants";
import type { CreateExpenseDto } from "../model/types";

export type CreateExpenseFieldErrors = Partial<
  Record<keyof CreateExpenseDto, string>
>;

export function validateCreateExpense(
  dto: Partial<CreateExpenseDto>,
): CreateExpenseFieldErrors | null {
  const errors: CreateExpenseFieldErrors = {};
  if (dto.amount == null || dto.amount < 1) {
    errors.amount = "Укажите сумму";
  }
  if (!dto.category_id) {
    errors.category_id = "Выберите категорию";
  }
  if (!dto.date) {
    errors.date = "Укажите дату";
  }
  if (dto.description && dto.description.length > MAX_DESCRIPTION_LENGTH) {
    errors.description = `Не больше ${MAX_DESCRIPTION_LENGTH} символов`;
  }
  return Object.keys(errors).length ? errors : null;
}
