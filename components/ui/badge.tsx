import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const badgeVariants = cva(
  "inline-flex items-center gap-1 font-mono shrink-0",
  {
    variants: {
      variant: {
        status:
          "rounded-full bg-amber-50 dark:bg-[#efd395]/12 text-amber-800 dark:text-[#efd395] ring-1 ring-inset ring-amber-600/20 dark:ring-[#efd395]/35 font-medium",
        accent:
          "rounded-full bg-slate-100 dark:bg-[#efd395]/12 text-slate-700 dark:text-[#efd395] dark:ring-1 dark:ring-inset dark:ring-[#efd395]/35 font-medium",
        outlinePill:
          "rounded-full bg-slate-100 dark:bg-[#262625] border border-slate-200 dark:border-[#4b4a48] text-slate-700 dark:text-[#efd395] font-medium",
        mutedPill:
          "rounded-full bg-slate-100 dark:bg-[#262625] dark:border dark:border-[#4b4a48]/60 text-slate-600 dark:text-[#a4a4a4]",
        tech:
          "rounded-md bg-slate-100 dark:bg-[#262625] border border-slate-200 dark:border-[#4b4a48]/60 text-slate-700 dark:text-[#c7c4bc]",
        techSurface:
          "rounded-md bg-slate-100/90 dark:bg-[#4b4a48]/35 dark:border dark:border-[#4b4a48]/60 text-slate-600 dark:text-[#c7c4bc]",
        tagOutline:
          "rounded-md bg-white dark:bg-[#262625] border border-slate-200 dark:border-[#4b4a48]/70 text-slate-600 dark:text-[#a4a4a4]",
      },
      size: {
        xs: "px-2 py-0.5 text-[10px]",
        sm: "px-2.5 py-0.5 text-[11px]",
        md: "px-2.5 py-1 text-[11px]",
        mdText: "px-2.5 py-1 text-xs",
        lg: "px-3 py-1 text-xs",
      },
    },
    defaultVariants: {
      variant: "tech",
      size: "sm",
    },
  }
);

export type BadgeProps = React.HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof badgeVariants> & {
    asChild?: boolean;
  };

/** Monospace status pill or technical metadata chip. */
export function Badge({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: BadgeProps) {
  const Comp = asChild ? Slot : "span";
  return (
    <Comp
      className={cn(badgeVariants({ variant, size }), className)}
      {...props}
    />
  );
}
