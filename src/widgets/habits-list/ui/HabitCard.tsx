import {
  formatDateISO,
  getMondayBasedWeekDates,
  type HabitStatus,
  type HabitWeekView,
  weekDayIndexFromDateString,
} from "@/entities/habit";
import styles from "./HabitCard.module.scss";
import { RemoveHabitButton } from "@/features/remove-habit";
import { UpdateHabitTrigger } from "@/features/update-habit/ui/UpdateHabitTrigger";
import { ChangeHabitComplitionButton } from "@/features/change-habit-complition";
import { Tag } from "antd";

const WEEK_DAYS = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"] as const;

const FOOTER_BY_STATUS: Record<
  HabitStatus,
  { text: string; className: string }
> = {
  done: { text: "Выполнено сегодня", className: styles.footerSuccess },
  pending: { text: "Ожидает выполнения", className: styles.footerMuted },
  missed: { text: "Пропущено сегодня", className: styles.footerError },
};

function formatStreakDays(count: number): string {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return `${count} день`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${count} дня`;
  }
  return `${count} дней`;
}

interface HabitCardProps {
  item: HabitWeekView;
}

export default function HabitCard({ item }: HabitCardProps) {
  const weekDates = getMondayBasedWeekDates();
  const todayIndex = weekDayIndexFromDateString(formatDateISO(new Date()));
  const todayStatus = item.week_completion[todayIndex] ?? "pending";
  const footer = FOOTER_BY_STATUS[todayStatus];

  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.title}>{item.habit.title}</h3>
        <div className={styles.actions}>
          <UpdateHabitTrigger habit={item.habit} />
          <RemoveHabitButton id={item.habit.id} />
        </div>
      </div>
      <Tag
        className={`${styles.streakTag} ${
          item.streakBroken ? styles.tagError : styles.tagWarning
        }`}
        color={item.streakBroken ? "error" : "gold"}
        variant="outlined"
      >
        {item.streakBroken
          ? "Серия прервана"
          : `Серия · ${formatStreakDays(item.streak)}`}
      </Tag>
      <div className={styles.week}>
        {WEEK_DAYS.map((label, index) => {
          return (
            <div key={label} className={styles.day}>
              <span className={styles.dayLabel}>{label}</span>
              <ChangeHabitComplitionButton
                status={item.week_completion[index]}
                id={item.habit.id}
                date={weekDates[index]}
              />
            </div>
          );
        })}
      </div>

      <p className={footer.className}>{footer.text}</p>
    </article>
  );
}
