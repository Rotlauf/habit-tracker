import styles from "./Header.module.scss";

export const Header = () => {
  return (
    <header className={styles.header}>
      <div className="container">
        <h2 className={styles.title}>Трекер привычек и расходов</h2>
      </div>
    </header>
  );
};
