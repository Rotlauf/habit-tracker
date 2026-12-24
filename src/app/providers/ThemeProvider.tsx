import { ThemeContext, type ThemeType } from "@/shared/lib/theme";
import { ConfigProvider, theme as antdTheme } from "antd";
import {
  useLayoutEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from "react";

const THEME_STORAGE_KEY = "theme";

function readStoredTheme(): ThemeType {
  const stored = localStorage.getItem(THEME_STORAGE_KEY);
  return stored === "dark" || stored === "light" ? stored : "light";
}

const ROBOTO_STACK =
  "'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";

export function ThemeProvider({ children }: PropsWithChildren) {
  const [theme, setTheme] = useState<ThemeType>(readStoredTheme);

  useLayoutEffect(() => {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const contextValue = useMemo(
    () => ({
      theme,
      setTheme,
      isDark: theme === "dark",
    }),
    [theme],
  );

  return (
    <ThemeContext.Provider value={contextValue}>
      <ConfigProvider
        theme={{
          algorithm:
            theme === "dark"
              ? antdTheme.darkAlgorithm
              : antdTheme.defaultAlgorithm,
          token: {
            fontFamily: ROBOTO_STACK,
            fontSize: 14,
            lineHeight: 1.6,
          },
        }}
      >
        {children}
      </ConfigProvider>
    </ThemeContext.Provider>
  );
}
