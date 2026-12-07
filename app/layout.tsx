import "./globals.css";

import { Metadata } from "next";
import Link from "next/link";
import localFont from "next/font/local";
import { JetBrains_Mono } from "next/font/google";
import clsx from "clsx";
import ThemeToggle from "@/components/theme-toggle";

const SaansFont = localFont({
  src: "./saans-font.woff2",
  display: "swap",
});

const JetBrainsMonoFont = JetBrains_Mono({
  display: "swap",
  variable: "--font-monospace",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tushar Agrawal — Software Engineer & Full-Stack Developer",
  description:
    "Software Engineer at Capgemini in Bangalore building full-stack web and mobile applications.",
  openGraph: {
    title: "Tushar Agrawal — Software Engineer & Full-Stack Developer",
    description:
      "Software Engineer at Capgemini in Bangalore building full-stack web and mobile applications.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tushar Agrawal — Software Engineer & Full-Stack Developer",
    description:
      "Software Engineer at Capgemini in Bangalore building full-stack web and mobile applications.",
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var isDark = saved === 'dark' || ((!saved || saved === 'system') && prefersDark);
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={clsx(
          SaansFont.className,
          JetBrainsMonoFont.variable,
          "min-h-screen bg-slate-50 text-slate-950 dark:bg-[#131313] dark:text-[#f2efe8] dark:bg-[radial-gradient(ellipse_75%_40%_at_50%_-10%,rgba(239,211,149,0.08),transparent)] transition-colors duration-200"
        )}
      >
        <div className="max-w-4xl mx-auto px-6 sm:px-10">
          <header className="pt-8 md:pt-14 pb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              aria-label="Tushar Agrawal — Home"
              className="text-base font-mono font-semibold tracking-tight text-slate-950 hover:text-slate-700 dark:text-[#f2efe8] dark:hover:text-[#efd395] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-4 focus-visible:ring-offset-slate-50 dark:focus-visible:ring-offset-[#131313] rounded-sm"
            >
              ta
            </Link>
            <div className="flex w-full sm:w-auto items-center justify-between sm:justify-end gap-4 sm:gap-6">
              <nav
                aria-label="Primary"
                className="flex items-center gap-4 sm:gap-6 text-xs font-mono text-slate-500 dark:text-[#a4a4a4]"
              >
                <Link
                  href="/#work"
                  className="hover:text-slate-950 dark:hover:text-[#f2efe8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-4 dark:focus-visible:ring-offset-[#131313] rounded-sm"
                >
                  Work
                </Link>
                <Link
                  href="/#background"
                  className="hover:text-slate-950 dark:hover:text-[#f2efe8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-4 dark:focus-visible:ring-offset-[#131313] rounded-sm"
                >
                  Background
                </Link>
                <Link
                  href="/#blog"
                  className="hover:text-slate-950 dark:hover:text-[#f2efe8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-4 dark:focus-visible:ring-offset-[#131313] rounded-sm"
                >
                  Blog
                </Link>
                <Link
                  href="/#contact"
                  className="hover:text-slate-950 dark:hover:text-[#f2efe8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-4 dark:focus-visible:ring-offset-[#131313] rounded-sm"
                >
                  Contact
                </Link>
              </nav>
              <ThemeToggle />
            </div>
          </header>
          {children}
          <footer className="border-t border-slate-200/80 dark:border-[#4b4a48]/55 py-8 mt-8 text-slate-500 dark:text-[#777674] font-mono text-xs tracking-tight flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
            <p>&copy; {new Date().getFullYear()} / Tushar Agrawal</p>
            <Link
              href="https://github.com/tusharag6/portfolio"
              target="_blank"
              rel="noopener noreferrer"
              className="dark:text-[#a4a4a4] hover:text-slate-950 dark:hover:text-[#efd395] transition-colors inline-flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-4 dark:focus-visible:ring-offset-[#131313] rounded-sm"
            >
              View source <span aria-hidden="true">↗</span>
            </Link>
          </footer>
        </div>
      </body>
    </html>
  );
}
