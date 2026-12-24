import type { HabitStatus } from "@/entities/habit";
import { useChangeHabitCompletion } from "../model/useChangeHabitCompletion";
import styles from "./ChangeHabitCompletionButton.module.scss";
import dayjs from "dayjs";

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
  const isCurrentDay = date === dayjs(new Date()).format("YYYY-MM-DD");
  const isDisabled = dayjs(date).isAfter(dayjs());

  return (
    <button
      type="button"
      className={`${styles.dayMark} ${STATUS_CLASS[status]} ${isCurrentDay ? styles.dayMarkCurrent : ""} ${isDisabled ? styles.dayMarkDisabled : ""}`}
      aria-label={`${date}, ${status}`}
      onClick={() => changeHabitCompletion(id, date, status)}
      disabled={isDisabled}
    >
      {status === "done" && <span aria-hidden>✓</span>}
      {status === "missed" && <span aria-hidden>−</span>}
    </button>
  );
}
