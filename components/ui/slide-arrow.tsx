import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ArrowDirection = "right" | "up-right" | "left";

type SlideArrowProps = {
  direction: ArrowDirection;
  className?: string;
};

const ARROW_ICON: Record<ArrowDirection, typeof ArrowRight> = {
  right: ArrowRight,
  "up-right": ArrowUpRight,
  left: ArrowLeft,
};

/** Directional button arrow that exits along its vector and re-enters from the opposite side on hover without reversing on mouse leave. */
export function SlideArrow({ direction, className }: SlideArrowProps) {
  const Icon = ARROW_ICON[direction];

  return (
    <span
      className={cn(
        "relative inline-flex w-3.5 h-3.5 shrink-0 items-center justify-center overflow-hidden",
        className
      )}
      aria-hidden="true"
    >
      <Icon className="ax-arrow-out w-3.5 h-3.5" data-dir={direction} />
      <Icon
        className="ax-arrow-in absolute inset-0 w-3.5 h-3.5"
        data-dir={direction}
      />
    </span>
  );
}
