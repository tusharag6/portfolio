import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PillButton } from "@/components/ui/pill-button";

export const metadata: Metadata = {
  title: "Page not found - Tushar Agrawal",
};

export default function NotFound() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="pt-8 pb-14 sm:pt-12 sm:pb-16 max-w-prose outline-none"
    >
      <Badge variant="outlinePill" size="lg">
        404 · Not found
      </Badge>

      <h1 className="mt-5 text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 dark:text-[color:var(--ax-ink)] text-balance">
        This page doesn&apos;t exist.
      </h1>

      <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-[color:var(--ax-muted)] leading-relaxed text-pretty">
        The link may be outdated or the route might have moved. You can head
        back home, explore my projects, or browse the blog.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <PillButton asChild variant="primary" size="md">
          <Link href="/">
            <ArrowLeft
              className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            Back home
          </Link>
        </PillButton>

        {[
          { href: "/#projects", label: "Projects" },
          { href: "/blog", label: "Blog" },
        ].map(({ href, label }) => (
          <PillButton key={href} asChild variant="secondary" size="md">
            <Link href={href}>
              {label}
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </PillButton>
        ))}
      </div>
    </main>
  );
}
