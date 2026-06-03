"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type AppThemeId = "night-sky" | "sunrise";

export const appThemes: Array<{
  id: AppThemeId;
  name: string;
  description: string;
}> = [
  {
    id: "night-sky",
    name: "Night Sky",
    description: "Purple glass console with violet glow.",
  },
  {
    id: "sunrise",
    name: "Sunrise Terminal",
    description: "Warm orange and white travel desk.",
  },
];

type ThemeContextValue = {
  theme: AppThemeId;
  setTheme: (theme: AppThemeId) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);
const storageKey = "flight-search-platform:theme";

function applyTheme(theme: AppThemeId) {
  document.body.classList.remove("theme-night-sky", "theme-sunrise");
  document.body.classList.add(`theme-${theme}`);
}

function isAppTheme(theme: string | null): theme is AppThemeId {
  return theme === "night-sky" || theme === "sunrise";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<AppThemeId>(() => {
    if (typeof window === "undefined") {
      return "night-sky";
    }

    const storedTheme = window.localStorage.getItem(storageKey);

    return isAppTheme(storedTheme) ? storedTheme : "night-sky";
  });

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      setTheme: (nextTheme) => {
        setThemeState(nextTheme);
        window.localStorage.setItem(storageKey, nextTheme);
      },
    }),
    [theme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider.");
  }

  return context;
}
