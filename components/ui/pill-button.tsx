import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { FOCUS_RING, FOCUS_RING_CARD } from "@/components/ui/styles";

export const pillButtonVariants = cva(
  "group inline-flex items-center justify-center gap-1.5 rounded-full font-mono font-medium transition-colors cursor-pointer disabled:pointer-events-none disabled:opacity-40",
  {
    variants: {
      variant: {
        primary:
          "bg-slate-950 text-white hover:bg-slate-800 dark:bg-[#efd395] dark:text-[#131313] dark:hover:bg-[#f5dfa9]",
        secondary:
          "border border-slate-300 dark:border-[#4b4a48]/80 bg-white dark:bg-[#1b1b1a] text-slate-700 hover:text-slate-950 hover:bg-slate-100/70 dark:text-[#f2efe8] dark:hover:text-[#efd395] dark:hover:bg-[#262625]",
        subtle:
          "border border-slate-200 dark:border-[#4b4a48]/70 bg-white dark:bg-[#1b1b1a] text-slate-600 hover:border-slate-300 hover:text-slate-950 dark:text-[#a4a4a4] dark:hover:border-[#efd395]/50 dark:hover:text-[#f2efe8]",
      },
      size: {
        xs: "px-2.5 py-0.5 text-[11px] leading-5",
        sm: "px-3 py-1.5 text-[11px]",
        default: "px-4 py-2 text-xs",
        md: "px-4 py-2.5 text-xs",
        lg: "px-5 py-2.5 text-xs",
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
