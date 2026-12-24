export type WeekRange = {
  startDate: Date;
  endDate: Date;
};

/** Календарная дата в локальной таймзоне, без сдвига UTC (для Supabase `date`). */
export function formatDateISO(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Сдвиг календарной даты `YYYY-MM-DD` на `delta` дней. */
export function addDaysISO(iso: string, delta: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  return formatDateISO(new Date(y, m - 1, d + delta));
}

/** Понедельник недели, в которую попадает `anchor` (локальное время). */
export function getMondayOfWeek(anchor: Date): Date {
  const date = new Date(anchor.getFullYear(), anchor.getMonth(), anchor.getDate());
  const weekday = date.getDay(); // 0 = вс, 1 = пн, …
  const diff = weekday === 0 ? -6 : 1 - weekday;
  date.setDate(date.getDate() + diff);
  return date;
}

/** 7 дат Пн…Вс как `YYYY-MM-DD`; `weekDates[0]` — понедельник. */
export function getMondayBasedWeekDates(anchor = new Date()): string[] {
  const monday = getMondayOfWeek(anchor);
  return Array.from({ length: 7 }, (_, index) => {
    const day = new Date(
      monday.getFullYear(),
      monday.getMonth(),
      monday.getDate() + index,
    );
    return formatDateISO(day);
  });
}

/** Индекс 0–6 (пн–вс) для строки `YYYY-MM-DD`. */
export function weekDayIndexFromDateString(date: string): number {
  const [y, m, d] = date.split("-").map(Number);
  const weekday = new Date(y, m - 1, d).getDay();
  return weekday === 0 ? 6 : weekday - 1;
}

export function getWeekRange(date: Date): WeekRange {
  const startDate = getMondayOfWeek(date);
  const endDate = new Date(
    startDate.getFullYear(),
    startDate.getMonth(),
    startDate.getDate() + 6,
  );
  return { startDate, endDate };
}