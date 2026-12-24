import { expenseStore } from "@/entities/expense";

export function useRemoveExpenseSubmit() {
  const remove = (id: string) => expenseStore.remove(id);
  return { remove };
}
