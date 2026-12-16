export type WeekRange = {
  startDate: Date;
  endDate: Date;
};

export function getWeekRange(date: Date): WeekRange {
  const startDate = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate() - date.getDay(),
  );
  const endDate = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate() + (6 - date.getDay()),
  );
  return { startDate, endDate };
}
