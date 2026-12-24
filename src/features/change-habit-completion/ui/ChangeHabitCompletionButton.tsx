import type { HabitStatus } from "@/entities/habit";
import { useChangeHabitCompletion } from "../model/useChangeHabitCompletion";
import styles from "./ChangeHabitCompletionButton.module.scss";

type ChangeHabitCompletionButtonProps = {
  status: HabitStatus;
  date: string;
  id: string;
};

const STATUS_CLASS: Record<HabitStatus, string> = {
  done: styles.dayMarkDone,
  missed: styles.dayMarkMissed,
  pending: styles.dayMarkPending,
};

export function ChangeHabitCompletionButton({
  status,
  date,
  id,
}: ChangeHabitCompletionButtonProps) {
  const { changeHabitCompletion } = useChangeHabitCompletion();
  return (
    <button
      type="button"
      className={`${styles.dayMark} ${STATUS_CLASS[status]}`}
      aria-label={`${date}, ${status}`}
      onClick={() => changeHabitCompletion(id, date, status)}
    >
      {status === "done" && <span aria-hidden>✓</span>}
      {status === "missed" && <span aria-hidden>−</span>}
    </button>
  );
}
