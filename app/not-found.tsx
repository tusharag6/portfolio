import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="py-16 sm:py-24 max-w-2xl">
      <span className="inline-flex items-center rounded-full bg-slate-100 dark:bg-[#262625] border border-slate-200 dark:border-[#4b4a48] px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:text-[#efd395]">
        404 · Not found
      </span>

      <h1 className="mt-5 text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 dark:text-[#f2efe8]">
        This page doesn&apos;t exist.
      </h1>

      <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-[#a4a4a4] leading-relaxed">
        The link may be outdated or the route might have moved. You can head
        back home, explore my projects, or browse the blog.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Link
          href="/"
          className="group inline-flex items-center gap-1.5 rounded-full bg-slate-950 hover:bg-slate-800 dark:bg-[#efd395] dark:hover:bg-[#f5deaa] px-4 py-2.5 font-mono text-xs font-medium text-white dark:text-[#131313] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#131313]"
        >
          <ArrowLeft
            className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
          Back home
        </Link>

        {[
          { href: "/#projects", label: "Projects" },
          { href: "/blog", label: "Blog" },
        ].map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className="group inline-flex items-center gap-1.5 rounded-full border border-slate-300 dark:border-[#4b4a48]/80 bg-white dark:bg-[#1b1b1a] hover:bg-slate-100/70 dark:hover:bg-[#262625] px-4 py-2.5 font-mono text-xs font-medium text-slate-700 dark:text-[#f2efe8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#131313]"
          >
            {label}
            <ArrowRight
              className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        ))}
      </div>
    </main>
  );
}
