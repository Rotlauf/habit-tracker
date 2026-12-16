import type { HabitWeekView } from "@/entities/habit";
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
  return (
    <div className={styles.list}>
      {items.map((item) => {
        return <HabitCard key={item.habit.id} item={item} />;
      })}
    </div>
  );
};
