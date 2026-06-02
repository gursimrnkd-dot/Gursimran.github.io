"use client";

import { createContext, useContext, useEffect, useState } from "react";

interface ThemeContextValue {
  isLight: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  isLight: false,
  toggleTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Always start dark on server to prevent SSR/hydration mismatch
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    setIsLight(localStorage.getItem("intro-theme") === "light");
  }, []);

  function toggleTheme() {
    const next = !isLight;
    setIsLight(next);
    localStorage.setItem("intro-theme", next ? "light" : "dark");
  }

  return (
    <ThemeContext.Provider value={{ isLight, toggleTheme }}>
      {/*
        data-theme activates [data-theme="light"] overrides in globals.css.
        Inline background/color kept as fallback for SSR flash prevention.
      */}
      <div
        data-theme={isLight ? "light" : "dark"}
        style={{
          background: isLight ? "#FFFFF0" : "#0E0E0E",
          color: isLight ? "#1f1f21" : "#E7E8CA",
          minHeight: "100vh",
          transition: "background 0.3s, color 0.3s",
        }}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
