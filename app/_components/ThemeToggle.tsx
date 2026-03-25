"use client";

import { useEffect, useMemo, useState } from "react";

type Theme = "dark" | "light";

const themeVars: Record<Theme, Record<string, string>> = {
  dark: {
    "--bp-theme": "dark",
    "--background": "#0b0b10",
    "--foreground": "#f6f7fb",
    "--bp-card": "#141427",
    "--bp-card-2": "#1a1a33",
    "--bp-shadow-card": "0 10px 30px rgba(0, 0, 0, 0.35)",
    "--bp-bg-base-1": "#0b0b10",
    "--bp-bg-base-2": "#07070c",
  },
  light: {
    "--bp-theme": "light",
    "--background": "#fbfbff",
    "--foreground": "#151520",
    "--bp-card": "#ffffff",
    "--bp-card-2": "#f3f4ff",
    "--bp-shadow-card": "0 16px 40px rgba(18, 18, 26, 0.14)",
    "--bp-bg-base-1": "#fbfbff",
    "--bp-bg-base-2": "#f6f6ff",
  },
};

function getPreferredTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  try {
    const saved = window.localStorage.getItem("bp-theme");
    if (saved === "light" || saved === "dark") return saved;
  } catch {}

  return window.matchMedia?.("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  const vars = themeVars[theme];
  for (const [name, value] of Object.entries(vars)) {
    document.documentElement.style.setProperty(name, value);
  }
  try {
    window.localStorage.setItem("bp-theme", theme);
  } catch {}
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const t = getPreferredTheme();
    applyTheme(t);
    setTheme(t);
  }, []);

  const label = useMemo(() => {
    if (!theme) return "主题";
    return theme === "light" ? "浅色" : "深色";
  }, [theme]);

  return (
    <button
      type="button"
      aria-label="切换主题"
      className="inline-flex items-center gap-2 rounded-full border border-border bg-card/40 px-3 py-2 text-sm text-foreground/90 backdrop-blur transition hover:border-accent/50 hover:text-foreground"
      onClick={() => {
        const next: Theme =
          (theme ?? getPreferredTheme()) === "light" ? "dark" : "light";
        applyTheme(next);
        setTheme(next);
      }}
    >
      <span className="h-2 w-2 rounded-full bg-accent" />
      <span>{label}</span>
    </button>
  );
}
