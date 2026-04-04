import defaultTheme from "tailwindcss/defaultTheme.js";

const themePreset = {
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        serif: ["Lobster", ...defaultTheme.fontFamily.serif],
        sans: ["Arimo Variable", ...defaultTheme.fontFamily.sans],
        mono: ["JetBrains Mono Variable", ...defaultTheme.fontFamily.mono],
      },
      colors: {
        background: "rgb(var(--theme-background) / <alpha-value>)",
        foreground: "rgb(var(--theme-foreground) / <alpha-value>)",
        muted: "rgb(var(--theme-foreground-muted) / <alpha-value>)",
        surface: {
          DEFAULT: "rgb(var(--theme-surface) / <alpha-value>)",
          muted: "rgb(var(--theme-surface-muted) / <alpha-value>)",
          backdrop: "rgb(var(--theme-surface-backdrop) / <alpha-value>)",
        },
        border: "rgb(var(--theme-border) / <alpha-value>)",
        accent: {
          DEFAULT: "rgb(var(--theme-accent) / <alpha-value>)",
          foreground: "rgb(var(--theme-accent-foreground) / <alpha-value>)",
          magenta: "rgb(var(--theme-accent-magenta) / <alpha-value>)",
          yellow: "rgb(var(--theme-accent-yellow) / <alpha-value>)",
        },
      },
      borderRadius: {
        panel: "1.25rem",
        control: "0.75rem",
      },
      boxShadow: {
        surface: "0 18px 48px rgb(var(--theme-shadow-color) / 0.18)",
      },
    },
  },
};

export default themePreset;
