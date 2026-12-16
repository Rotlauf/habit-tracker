import { habitStore } from "@/entities/habit";

export function useRemoveHabitSubmit() {
  const removeHabit = async (id: string) => {
    await habitStore.removeHabit(id);
  };
  return {
    removeHabit,
  };
}
