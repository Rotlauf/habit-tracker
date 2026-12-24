import { habitStore, type HabitStatus } from "@/entities/habit";
import { message } from "antd";

export function useChangeHabitCompletion() {
  return {
    changeHabitCompletion: (id: string, date: string, status: HabitStatus) => {
      habitStore
        .changeHabitCompletion(id, date, status)
        .catch(() => message.error("Не удалось изменить отметку привычки"));
    },
  };
}
