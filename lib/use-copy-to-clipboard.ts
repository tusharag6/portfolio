"use client";
import { useCallback, useEffect, useRef, useState } from "react";

type CopyStatus = "idle" | "copied" | "failed";

/** Copies text via the Clipboard API with automatic status reset and unmount cleanup. */
export function useCopyToClipboard(resetMs = 2000) {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const copy = useCallback(
    async (text: string) => {
      if (timerRef.current) clearTimeout(timerRef.current);

      try {
        if (!navigator?.clipboard?.writeText) {
          throw new Error("Clipboard API unavailable");
        }
        await navigator.clipboard.writeText(text);
        setStatus("copied");
        timerRef.current = setTimeout(() => setStatus("idle"), resetMs);
      } catch {
        setStatus("failed");
        timerRef.current = setTimeout(() => setStatus("idle"), resetMs * 2);
      }
    },
    [resetMs]
  );

  return {
    copied: status === "copied",
    copyFailed: status === "failed",
    copy,
  };
}
