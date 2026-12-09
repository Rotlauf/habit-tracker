import { ThemeSwitcher } from "@/features/switch-theme";
import styles from "./Header.module.scss";

export const Header = () => {
  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.headerContent}>
          <div className={styles.brand}>
            <span className={styles.logo} aria-hidden />
            <h2 className={styles.title}>Habit &amp; Expense Tracker</h2>
          </div>
          <div className={styles.actions}>
            <span className={styles.themeLabel}>Тёмная тема</span>
            <ThemeSwitcher />
          </div>
        </div>
      </div>
    </header>
  );
};