import { ConfigProvider } from "antd";
import type { PropsWithChildren } from "react";

const ROBOTO_STACK =
  "'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";

const AppProviders = ({ children }: PropsWithChildren) => (
  <ConfigProvider
    theme={{
      token: {
        fontFamily: ROBOTO_STACK,
        fontSize: 14,
        lineHeight: 1.5714,
      },
    }}
  >
    {children}
  </ConfigProvider>
);

export default AppProviders;