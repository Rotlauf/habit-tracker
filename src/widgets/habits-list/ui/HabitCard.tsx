import type { HabitStatus, HabitWeekView } from "@/entities/habit";
import { EditOutlined } from "@ant-design/icons";
import { Button } from "antd";
import styles from "./HabitCard.module.scss";
import { RemoveHabitButton } from "@/features/remove-habit";

const WEEK_DAYS = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"] as const;

const FOOTER_BY_STATUS: Record<
  HabitStatus,
  { text: string; className: string }
> = {
  done: { text: "Выполнено сегодня", className: styles.footerSuccess },
  pending: { text: "Ожидает выполнения", className: styles.footerMuted },
  missed: { text: "Пропущено сегодня", className: styles.footerError },
};

function getMondayBasedDayIndex(date = new Date()): number {
  const day = date.getDay();
  return day === 0 ? 6 : day - 1;
}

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
  const todayStatus =
    item.week_completion[getMondayBasedDayIndex()] ?? "pending";
  const footer = FOOTER_BY_STATUS[todayStatus];

  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.title}>{item.habit.title}</h3>
        <div className={styles.actions}>
          <Button
            type="text"
            size="small"
            icon={<EditOutlined />}
            aria-label="Редактировать привычку"
            onClick={() => {}}
          />
          <RemoveHabitButton id={item.habit.id} />
        </div>
      </div>

      <span className={item.streakBroken ? styles.tagError : styles.tagWarning}>
        {item.streakBroken
          ? "Серия прервана"
          : `Серия · ${formatStreakDays(item.streak)}`}
      </span>

      <div className={styles.week}>
        {WEEK_DAYS.map((label, index) => {
          const status = item.week_completion[index];
          return (
            <div key={label} className={styles.day}>
              <span className={styles.dayLabel}>{label}</span>
              <button
                type="button"
                className={[
                  styles.dayMark,
                  status === "done" && styles.dayMarkDone,
                  status === "missed" && styles.dayMarkMissed,
                  status === "pending" && styles.dayMarkPending,
                ]
                  .filter(Boolean)
                  .join(" ")}
                aria-label={`${label}, ${status}`}
                onClick={() => {}}
              >
                {status === "done" && <span aria-hidden>✓</span>}
                {status === "missed" && <span aria-hidden>−</span>}
              </button>
            </div>
          );
        })}
      </div>

      <p className={footer.className}>{footer.text}</p>
    </article>
  );
}
