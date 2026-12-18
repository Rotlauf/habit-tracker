import type { ReactNode } from "react";
import styles from "./StatCard.module.scss";

type StatCardProps = {
  title: string;
  children: ReactNode;
  className?: string;
  "aria-label"?: string;
};

function StatCardRoot({ title, children, className, "aria-label": ariaLabel }: StatCardProps) {
  return (
    <section
      className={[styles.card, className].filter(Boolean).join(" ")}
      aria-label={ariaLabel ?? title}
    >
      <h4 className={styles.title}>{title}</h4>
      <div className={styles.body}>{children}</div>
    </section>
  );
}

function StatCardValue({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={[styles.value, className].filter(Boolean).join(" ")}>{children}</div>
  );
}

function StatCardValueRow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={[styles.valueRow, className].filter(Boolean).join(" ")}>{children}</div>
  );
}

function StatCardMeta({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={[styles.meta, className].filter(Boolean).join(" ")}>{children}</span>
  );
}

function StatCardSub({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={[styles.sub, className].filter(Boolean).join(" ")}>{children}</p>;
}

export const StatCard = Object.assign(StatCardRoot, {
  Value: StatCardValue,
  ValueRow: StatCardValueRow,
  Meta: StatCardMeta,
  Sub: StatCardSub,
});