import { useChangeHabitComplition } from "../model/useChangeHabitComplition";
import styles from "./ChangeHabitComplitionButton.module.scss";

interface ChangeHabitComplitionButtonProps {
  status: "done" | "missed" | "pending";
  date: string;
  id: string;
}

export default function ChangeHabitComplitionButton({
  status,
  date,
  id,
}: ChangeHabitComplitionButtonProps) {
  const { changeHabitComplition } = useChangeHabitComplition();
  return (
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
      aria-label={`${date}, ${status}`}
      onClick={() => {
        changeHabitComplition(id, date, status);
      }}
    >
      {status === "done" && <span aria-hidden>✓</span>}
      {status === "missed" && <span aria-hidden>−</span>}
    </button>
  );
}
