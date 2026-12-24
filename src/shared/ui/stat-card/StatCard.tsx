import type { ReactNode } from "react";
import styles from "./StatCard.module.scss";

type StatCardProps = {
  title: string;
  children: ReactNode;
  className?: string;
};

type StatCardPartProps = {
  children: ReactNode;
  className?: string;
};

const cx = (...names: (string | undefined)[]) =>
  names.filter(Boolean).join(" ");

export function StatCard({ title, children, className }: StatCardProps) {
  return (
    <section className={cx(styles.card, className)} aria-label={title}>
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.body}>{children}</div>
    </section>
  );
}

export function StatCardValue({ children, className }: StatCardPartProps) {
  return <div className={cx(styles.value, className)}>{children}</div>;
}

export function StatCardSub({ children, className }: StatCardPartProps) {
  return <p className={cx(styles.sub, className)}>{children}</p>;
}
