import type { CreateExpenseDto } from "../model/types";
export type CreateExpenseFieldErrors = Partial<
  Record<keyof CreateExpenseDto | "amount", string>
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
  if (dto.description && dto.description.length > 100) {
    errors.description = "Не больше 100 символов";
  }
  return Object.keys(errors).length ? errors : null;
}
