import {
  formatStreakUnit,
  type HabitStatus,
  type HabitWeekView,
} from "@/entities/habit";
import { ChangeHabitCompletionButton } from "@/features/change-habit-completion";
import { RemoveHabitButton } from "@/features/remove-habit";
import { UpdateHabitTrigger } from "@/features/update-habit";
import {
  formatDateISO,
  getMondayBasedWeekDates,
  weekDayIndexFromDateString,
} from "@/shared/lib/date";
import { Tag } from "antd";
import styles from "./HabitCard.module.scss";

const WEEK_DAYS = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"] as const;

const FOOTER_BY_STATUS: Record<
  HabitStatus,
  { text: string; className: string }
> = {
  done: { text: "Выполнено сегодня", className: styles.footerSuccess },
  pending: { text: "Ожидает выполнения", className: styles.footerMuted },
  missed: { text: "Пропущено сегодня", className: styles.footerError },
};

type HabitCardProps = {
  item: HabitWeekView;
};

export function HabitCard({ item }: HabitCardProps) {
  const weekDates = getMondayBasedWeekDates();
  const todayIndex = weekDayIndexFromDateString(formatDateISO(new Date()));
  const todayStatus = item.week_completion[todayIndex] ?? "pending";
  const footer = FOOTER_BY_STATUS[todayStatus];

  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <h2 className={styles.title}>{item.habit.title}</h2>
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
          : `Серия · ${item.streak} ${formatStreakUnit(item.streak)}`}
      </Tag>
      <div className={styles.week}>
        {WEEK_DAYS.map((label, index) => (
          <div key={label} className={styles.day}>
            <span className={styles.dayLabel}>{label}</span>
            <ChangeHabitCompletionButton
              status={item.week_completion[index]}
              id={item.habit.id}
              date={weekDates[index]}
            />
          </div>
        ))}
      </div>

      <p className={footer.className}>{footer.text}</p>
    </article>
  );
}
