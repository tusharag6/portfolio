"use client";
import React from "react";
import { Check } from "lucide-react";
import { INLINE_LINK } from "@/components/ui/styles";
import { SITE_EMAIL } from "@/lib/site";
import { useCopyToClipboard } from "@/lib/use-copy-to-clipboard";
import { cn } from "@/lib/utils";

/** Inline button that copies the site email address with accessible status feedback. */
export default function CopyEmailLink({
  label = "Request a walkthrough",
}: {
  label?: string;
}) {
  const { copied, copyFailed, copy } = useCopyToClipboard();

  return (
    <>
      <button
        type="button"
        onClick={() => {
                  if (window.matchMedia("(max-width: 639px)").matches) {
                    window.location.href = `mailto:${SITE_EMAIL}`;
                  } else {
                    void copy(SITE_EMAIL);
                  }
                }}
        className={cn("inline-flex items-center gap-1 cursor-pointer", INLINE_LINK)}
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-[color:var(--ax-accent)]" aria-hidden="true" />
            <span>Copied {SITE_EMAIL}</span>
          </>
        ) : (
          <span>{label}</span>
        )}
      </button>
      <span
        role="status"
        className={
          copyFailed
            ? "ml-2 font-mono text-xs text-amber-800 dark:text-[color:var(--ax-accent)]"
            : "sr-only"
        }
      >
        {copyFailed
          ? `Clipboard unavailable — email ${SITE_EMAIL}`
          : copied
            ? "Email copied"
            : ""}
      </span>
    </>
  );
}
