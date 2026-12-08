import { useTheme } from "@/app/providers/ThemeProvider";
import { Switch } from "antd";
import styles from "./ThemeSwitcher.module.scss";

export function ThemeSwitcher() {
  const { isDark, setTheme } = useTheme();

  return (
    <div className={styles.themeSwitcher}>
      <Switch
        checked={isDark}
        onChange={(checked) => setTheme(checked ? "dark" : "light")}
        checkedChildren="🌙"
        unCheckedChildren="☀️"
      />
    </div>
  );
}