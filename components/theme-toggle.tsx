"use client";
import React, { useEffect, useState } from "react";
import { Monitor, Moon, Sun } from "lucide-react";

type ThemeMode = "light" | "system" | "dark";

const STORAGE_KEY = "theme";

function applyTheme(mode: ThemeMode) {
  const root = document.documentElement;
  const prefersDark = window.matchMedia(
    "(prefers-color-scheme: dark)"
  ).matches;
  const isDark = mode === "dark" || (mode === "system" && prefersDark);
  root.classList.toggle("dark", isDark);
  root.style.colorScheme = isDark ? "dark" : "light";
}

export default function ThemeToggle() {
  const [mode, setMode] = useState<ThemeMode>("system");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    const initial: ThemeMode =
      saved === "light" || saved === "dark" || saved === "system"
        ? saved
        : "system";
    setMode(initial);
    applyTheme(initial);
    setMounted(true);

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const handleSystemChange = () => {
      const current = localStorage.getItem(STORAGE_KEY);
      if (!current || current === "system") {
        applyTheme("system");
      }
    };
    media.addEventListener("change", handleSystemChange);
    return () => media.removeEventListener("change", handleSystemChange);
  }, []);

  const selectTheme = (next: ThemeMode) => {
    setMode(next);
    if (next === "system") {
      localStorage.removeItem(STORAGE_KEY);
    } else {
      localStorage.setItem(STORAGE_KEY, next);
    }
    applyTheme(next);
  };

  const options: { value: ThemeMode; label: string; icon: React.ReactNode }[] =
    [
      {
        value: "light",
        label: "Light theme",
        icon: <Sun className="w-3.5 h-3.5" aria-hidden="true" />,
      },
      {
        value: "system",
        label: "System theme",
        icon: <Monitor className="w-3.5 h-3.5" aria-hidden="true" />,
      },
      {
        value: "dark",
        label: "Dark theme",
        icon: <Moon className="w-3.5 h-3.5" aria-hidden="true" />,
      },
    ];

  return (
    <div
      role="group"
      aria-label="Color theme"
      className="inline-flex items-center rounded-full border border-slate-200/90 bg-slate-100/80 p-0.5 dark:border-[#4b4a48]/70 dark:bg-[#1b1b1a]"
    >
      {options.map((option) => {
        const isActive = mounted && mode === option.value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => selectTheme(option.value)}
            aria-label={option.label}
            aria-pressed={isActive}
            title={option.label}
            className={`inline-flex h-6 w-6 items-center justify-center rounded-full transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] ${
              isActive
                ? "bg-white text-slate-950 shadow-2xs dark:bg-[#262625] dark:text-[#efd395] dark:shadow-[inset_0_1px_0_rgba(239,211,149,0.12)]"
                : "text-slate-500 hover:text-slate-900 dark:text-[#777674] dark:hover:text-[#f2efe8]"
            }`}
          >
            {option.icon}
          </button>
        );
      })}
    </div>
  );
}
