import { NavLink } from "react-router-dom";
import styles from "./AppNav.module.scss";

const NAV_ITEMS = [
  { to: "/dashboard", label: "Обзор", end: true },
  { to: "/expenses", label: "Расходы" },
  { to: "/habits", label: "Привычки" },
] as const;

export const AppNav = () => {
  return (
    <nav className={styles.nav} aria-label="Разделы приложения">
      {NAV_ITEMS.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={"end" in item ? item.end : false}
          className={({ isActive }) =>
            isActive ? `${styles.link} ${styles.linkActive}` : styles.link
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
};