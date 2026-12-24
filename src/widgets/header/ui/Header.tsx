import { ThemeSwitcher } from "@/features/switch-theme";
import styles from "./Header.module.scss";

export const Header = () => {
  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.headerContent}>
          <div className={styles.brand}>
            <span className={styles.logo} aria-hidden />
            <span className={styles.title}>Трекер привычек и расходов</span>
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