"use client";

import { Icons } from "@/components/icons";
import { useTheme } from "@/components/theme/ThemeProvider";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="theme-toggle" role="group" aria-label="Theme">
      <button
        type="button"
        className={theme === "light" ? "on" : undefined}
        aria-pressed={theme === "light"}
        onClick={() => setTheme("light")}
      >
        <Icons.sun /> Light
      </button>
      <button
        type="button"
        className={theme === "dark" ? "on" : undefined}
        aria-pressed={theme === "dark"}
        onClick={() => setTheme("dark")}
      >
        <Icons.moon /> Dark
      </button>
    </div>
  );
}
