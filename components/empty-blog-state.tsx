import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { INLINE_LINK } from "@/components/ui/styles";
import { cn } from "@/lib/utils";

export default function EmptyBlogState() {
  return (
    <Card variant="dashed" radius="xl" className="p-6">
      <Badge variant="accent" size="sm">
        Publishing soon
      </Badge>
      <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-[color:var(--ax-muted)] leading-relaxed text-pretty">
        First essays are still in draft.{" "}
        <a className={cn("inline-flex items-center", INLINE_LINK)} href="/rss.xml">
          Subscribe via RSS
        </a>{" "}
        to catch new posts when they ship.
      </p>
    </Card>
  );
}
