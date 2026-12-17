import { habitStore } from "@/entities/habit";

export function useChangeHabitComplition() {
  return {
    changeHabitComplition: (
      id: string,
      date: string,
      status: "done" | "missed" | "pending",
    ) => {
      habitStore.changeHabitComplition(id, date, status);
    },
  };
}
