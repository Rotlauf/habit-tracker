import { habitStore } from "@/entities/habit";

export function useRemoveHabitSubmit() {
  const removeHabit = async (id: string) => {
    console.log("removeHabit");
    await habitStore.removeHabit(id);
  };
  return {
    removeHabit,
  };
}
