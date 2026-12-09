"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PillButton } from "@/components/ui/pill-button";

export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const digest =
    error instanceof Error &&
    "digest" in error &&
    typeof error.digest === "string"
      ? error.digest
      : null;

  return (
    <main
      id="main-content"
      tabIndex={-1}
      role="alert"
      className="pt-8 pb-14 sm:pt-12 sm:pb-16 max-w-prose outline-none"
    >
      <Badge variant="outlinePill" size="lg">
        Error · Unexpected
      </Badge>

      <h1 className="mt-5 text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 dark:text-[color:var(--ax-ink)] text-balance">
        Something went wrong.
      </h1>

      <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-[color:var(--ax-muted)] leading-relaxed text-pretty">
        An unexpected error interrupted rendering this page. You can try
        loading it again or head back home.
      </p>

      {digest && (
        <p className="mt-3 font-mono text-xs text-slate-500 dark:text-[color:var(--ax-subtle)]">
          Reference: {digest}
        </p>
      )}

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <PillButton
          variant="primary"
          size="md"
          onClick={() => {
            if (typeof retry === "function") {
              retry();
            } else {
              window.location.reload();
            }
          }}
        >
          <RotateCcw
            className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-rotate-45"
            aria-hidden="true"
          />
          Try again
        </PillButton>

        <PillButton asChild variant="secondary" size="md">
          <Link href="/">
            <ArrowLeft
              className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            Back home
          </Link>
        </PillButton>
      </div>
    </main>
  );
}
