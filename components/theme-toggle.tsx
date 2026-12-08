"use client";
import React, { useEffect, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { motion } from "motion/react";
import { SPRING_PILL } from "@/lib/motion";

type ThemeMode = "light" | "dark";

const STORAGE_KEY = "theme";
let sessionTheme: ThemeMode | null = null;
const themeListeners = new Set<() => void>();

function notifyThemeChange() {
  for (const listener of themeListeners) {
    listener();
  }
}

function readStoredTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // Storage can be unavailable in private browsing.
  }
  return sessionTheme ?? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
}

function getThemeServerSnapshot(): ThemeMode | null {
  return null;
}

function applyTheme(mode: ThemeMode) {
  const root = document.documentElement;
  const isDark = mode === "dark";
  root.classList.toggle("dark", isDark);
  root.style.colorScheme = isDark ? "dark" : "light";
}

function subscribeTheme(onStoreChange: () => void) {
  themeListeners.add(onStoreChange);

  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === STORAGE_KEY) {
      sessionTheme = null;
      applyTheme(readStoredTheme());
      onStoreChange();
    }
  };

  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  systemTheme.addEventListener("change", onStoreChange);
  window.addEventListener("storage", handleStorage);
  return () => {
    systemTheme.removeEventListener("change", onStoreChange);
    themeListeners.delete(onStoreChange);
    window.removeEventListener("storage", handleStorage);
  };
}

function selectTheme(next: ThemeMode) {
  sessionTheme = next;
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Ignore storage access errors in restricted environments.
  }
  applyTheme(next);
  notifyThemeChange();
}

export default function ThemeToggle() {
  const mode = useSyncExternalStore(
    subscribeTheme,
    readStoredTheme,
    getThemeServerSnapshot
  );

  useEffect(() => {
    if (mode !== null) {
      applyTheme(mode);
    }
  }, [mode]);

  const options: { value: ThemeMode; label: string; icon: React.ReactNode }[] =
    [
      {
        value: "light",
        label: "Light theme",
        icon: <Sun className="w-3.5 h-3.5" aria-hidden="true" />,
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
        const isActive = mode === option.value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => selectTheme(option.value)}
            aria-label={option.label}
            aria-pressed={isActive}
            title={option.label}
            className={`relative inline-flex h-6 w-6 items-center justify-center rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] ${
              isActive
                ? "text-slate-950 dark:text-[#efd395]"
                : "text-slate-600 hover:text-slate-900 dark:text-[#92908c] dark:hover:text-[#f2efe8]"
            }`}
          >
            {mode === null && (
              <span aria-hidden="true" className={option.value === "dark"
                ? "absolute inset-0 hidden rounded-full dark:block dark:bg-[#262625]"
                : "absolute inset-0 rounded-full bg-white dark:hidden"} />
            )}
            {isActive && (
              <motion.span
                layoutId="theme-toggle-pill"
                transition={SPRING_PILL}
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-white shadow-2xs dark:bg-[#262625] dark:shadow-[inset_0_1px_0_rgba(239,211,149,0.12)]"
              />
            )}
            <span className="relative z-10 inline-flex items-center justify-center">
              {option.icon}
            </span>
          </button>
        );
      })}
    </div>
  );
}
