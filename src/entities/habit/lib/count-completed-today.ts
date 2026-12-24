import { formatDateISO, weekDayIndexFromDateString } from "@/shared/lib/date";
import type { HabitWeekView } from "../model/types";

export const countCompletedToday = (items: HabitWeekView[]) => {
  const todayIndex = weekDayIndexFromDateString(formatDateISO(new Date()));
  return items.filter((item) => item.week_completion[todayIndex] === "done")
    .length;
};
