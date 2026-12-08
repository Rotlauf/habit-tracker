import type { PropsWithChildren } from "react";
import { ThemeProvider } from "./ThemeProvider";

const AppProviders = ({ children }: PropsWithChildren) => (
  <ThemeProvider>{children}</ThemeProvider>
);

export default AppProviders;