"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import ThemeToggle from "@/components/theme-toggle";
import { EASE_FLUID } from "@/lib/motion";

const navItems = [
  { href: "/#projects", label: "Projects" },
  { href: "/#background", label: "Background" },
  { href: "/blog", label: "Blog" },
];

/** Site-wide top navigation header with subtle entrance motion. */
export default function SiteHeader() {
  const pathname = usePathname();
  return (
    <motion.header
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.36, ease: EASE_FLUID }}
      className="pt-8 md:pt-14 pb-8 flex flex-wrap items-center justify-between gap-1 sm:gap-4"
    >
      <Link
        href="/"
        aria-label="Tushar Agrawal - Home"
        className="inline-flex items-center text-base font-mono font-semibold tracking-tight text-slate-950 hover:text-slate-700 dark:text-[#f2efe8] dark:hover:text-[#efd395] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-4 focus-visible:ring-offset-slate-50 dark:focus-visible:ring-offset-[#131313] rounded-sm"
      >
        ta
      </Link>
      <div className="flex items-center justify-end gap-1.5 sm:gap-6">
        <nav
          aria-label="Primary"
          className="flex items-center gap-1.5 sm:gap-6 text-xs font-mono text-slate-500 dark:text-[#a4a4a4]"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={
                (item.href === "/blog" && (pathname === "/blog" || pathname.startsWith("/blog/"))) ||
                (item.href === "/#projects" && pathname.startsWith("/projects/"))
                  ? "location"
                  : undefined
              }
              className="inline-flex items-center aria-[current]:underline underline-offset-4 aria-[current]:text-slate-950 dark:aria-[current]:text-[#efd395] hover:text-slate-950 dark:hover:text-[#f2efe8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-4 focus-visible:ring-offset-slate-50 dark:focus-visible:ring-offset-[#131313] rounded-sm"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </motion.header>
  );
}
