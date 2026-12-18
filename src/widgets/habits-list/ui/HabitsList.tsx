import {
  countComplitedToday,
  getWeekRange,
  type HabitWeekView,
} from "@/entities/habit";
import styles from "./HabitsList.module.scss";
import HabitCard from "./HabitCard";
import { Empty, Skeleton } from "antd";

interface HabitsListProps {
  items: HabitWeekView[];
  isLoading: boolean;
}

export const HabitsList = ({ items, isLoading }: HabitsListProps) => {
  if (isLoading) {
    return <Skeleton active paragraph={{ rows: 5 }} />;
  }
  if (items.length === 0) {
    return <Empty description="Нет привычек" />;
  }

  console.log(getWeekRange(new Date()));
  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        {getWeekRange(new Date()).startDate.getDate()}{" "}
        {getWeekRange(new Date()).startDate.toLocaleString("ru-RU", {
          month: "long",
        })}{" "}
        — {getWeekRange(new Date()).endDate.getDate()}{" "}
        {getWeekRange(new Date()).endDate.toLocaleString("ru-RU", {
          month: "long",
        })}{" "}
        {getWeekRange(new Date()).endDate.getFullYear()}
        <div>
          {" "}
          {countComplitedToday(items)} из {items.length} выполнено сегодня
        </div>
      </div>

      <div className={styles.list}>
        {items.map((item) => {
          return <HabitCard key={item.habit.id} item={item} />;
        })}
      </div>
    </div>
  );
};
