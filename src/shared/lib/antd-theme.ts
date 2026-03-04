import type { ThemeConfig } from "antd";

// Kustomisasi tema Ant Design
// Token tersedia di: https://ant.design/docs/react/customize-theme
export const antdTheme: ThemeConfig = {
  token: {
    colorPrimary: "#1677ff",
    borderRadius: 8,
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    colorSuccess: "#52c41a",
    colorError: "#ff4d4f",
    colorWarning: "#faad14",
  },
  components: {
    Button: { borderRadius: 8 },
    Card: { borderRadius: 12 },
    Input: { borderRadius: 8 },
    Select: { borderRadius: 8 },
  },
};
