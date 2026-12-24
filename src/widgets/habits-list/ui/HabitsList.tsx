import { countCompletedToday, type HabitWeekView } from "@/entities/habit";
import { getWeekRange } from "@/shared/lib/date";
import { Empty, Skeleton } from "antd";
import { HabitCard } from "./HabitCard";
import styles from "./HabitsList.module.scss";

type HabitsListProps = {
  items: HabitWeekView[];
  isLoading: boolean;
};

const formatDayMonth = (date: Date) =>
  `${date.getDate()} ${date.toLocaleString("ru-RU", { month: "long" })}`;

export const HabitsList = ({ items, isLoading }: HabitsListProps) => {
  if (isLoading) {
    return <Skeleton active paragraph={{ rows: 5 }} />;
  }
  if (items.length === 0) {
    return <Empty description="Нет привычек" />;
  }

  const { startDate, endDate } = getWeekRange(new Date());

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        {formatDayMonth(startDate)} — {formatDayMonth(endDate)}{" "}
        {endDate.getFullYear()}
        <div>
          {countCompletedToday(items)} из {items.length} выполнено сегодня
        </div>
      </div>

      <div className={styles.list}>
        {items.map((item) => (
          <HabitCard key={item.habit.id} item={item} />
        ))}
      </div>
    </div>
  );
};
