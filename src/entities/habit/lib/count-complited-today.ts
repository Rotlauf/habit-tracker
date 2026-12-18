import { formatDateISO, weekDayIndexFromDateString } from "./week-range";
import type { HabitWeekView } from "../model/types";

export const countComplitedToday = (items: HabitWeekView[]) => {
  const todayIndex = weekDayIndexFromDateString(formatDateISO(new Date()));
  return items.filter((item) => item.week_completion[todayIndex] === "done")
    .length;
};
