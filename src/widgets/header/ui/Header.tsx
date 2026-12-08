import { ThemeSwitcher } from "@/features/switch-theme";
import styles from "./Header.module.scss";

export const Header = () => {
  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.headerContent}>
          <h2 className={styles.title}>Трекер привычек и расходов</h2>
          <ThemeSwitcher />
        </div>
      </div>
    </header>
  );
};
