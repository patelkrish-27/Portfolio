export const theme = {
  colors: {
    bg: "#080808",
    bgAlt: "#0a0f0c",
    bgElevated: "#0d1210",
    bgFooter: "#060606",
    accent: "#1db954",
    accentDark: "#17a349",
    textPrimary: "#ffffff",
    textMuted: "#a0a0a0",
    borderSubtle: "rgba(255,255,255,0.08)",
    glassFill: "rgba(255,255,255,0.04)",
    accentGlow: "rgba(29,185,84,0.25)",
  },
} as const;

export type Theme = typeof theme;
