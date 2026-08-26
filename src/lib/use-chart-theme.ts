"use client";

import { useTheme } from "next-themes";

// Recharts requires literal color strings (not CSS classes), so charts that
// live outside the always-dark globe instrument panel need their own
// theme-aware color set. Charts inside the globe hero stay hardcoded dark
// intentionally (see CommandCenter.tsx) and don't use this hook.
export function useChartTheme() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme !== "light";

  return isDark
    ? {
        grid: "#1E2A3F",
        axisText: "#7C8AA0",
        tooltipBg: "#101A2E",
        tooltipBorder: "#1E2A3F",
        tooltipLabel: "#7C8AA0",
      }
    : {
        grid: "#E2E8F0",
        axisText: "#64748B",
        tooltipBg: "#FFFFFF",
        tooltipBorder: "#E2E8F0",
        tooltipLabel: "#475569",
      };
}
