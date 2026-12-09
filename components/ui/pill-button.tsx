import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { FOCUS_RING, FOCUS_RING_CARD } from "@/components/ui/styles";

export const pillButtonVariants = cva(
  "ax-arrow-btn group/btn inline-flex items-center justify-center gap-1 rounded-[6px] font-medium tracking-[-0.01em] transition-all cursor-pointer disabled:pointer-events-none disabled:opacity-40",
  {
    variants: {
      variant: {
        primary:
          "border border-transparent bg-slate-950 text-white hover:bg-slate-800 dark:bg-[var(--ax-btn-bg)] dark:text-[color:var(--ax-btn-ink)] dark:hover:opacity-90",
        secondary:
          "border border-slate-300 dark:border-[var(--ax-sec-border)] bg-white dark:bg-[var(--ax-sec-bg)] text-slate-700 hover:text-slate-950 hover:bg-slate-100/70 dark:text-[color:var(--ax-ink)] dark:hover:text-[color:var(--ax-ink)] dark:hover:bg-[var(--ax-sec-hover-bg)] dark:hover:border-[var(--ax-sec-hover-border)]",
        subtle:
          "border border-slate-200 dark:border-[var(--ax-sec-border)] bg-white dark:bg-[var(--ax-sec-bg)] text-slate-600 hover:border-slate-300 hover:text-slate-950 dark:text-[color:var(--ax-muted)] dark:hover:border-[var(--ax-sec-hover-border)] dark:hover:text-[color:var(--ax-ink)]",
      },
      size: {
        xs: "h-6 px-2 text-[11px] leading-none",
        sm: "h-7 px-2.5 text-xs leading-none",
        default: "h-8 px-3 text-[13px] leading-none",
        md: "h-8 px-3 text-[13px] leading-none",
        lg: "h-8 px-3 text-[13px] leading-none",
      },
      surface: {
        page: FOCUS_RING,
        card: FOCUS_RING_CARD,
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
      surface: "page",
    },
  }
);

export type PillButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof pillButtonVariants> & {
    asChild?: boolean;
  };

/** Tactile monospace pill control shared across primary CTAs, secondary links, and utility pills. */
export function PillButton({
  className,
  variant,
  size,
  surface,
  asChild = false,
  type = "button",
  ...props
}: PillButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      {...(!asChild ? { type } : {})}
      className={cn(pillButtonVariants({ variant, size, surface }), className)}
      {...props}
    />
  );
}
