import { habitStore } from "@/entities/habit";

export function useChangeHabitComplition() {
  return {
    changeHabitComplition: (
      id: string,
      date: string,
      status: "done" | "missed" | "pending",
    ) => {
      // Store сам откатывает отметку и показывает ошибку.
      habitStore.changeHabitComplition(id, date, status).catch(() => {});
    },
  };
}
