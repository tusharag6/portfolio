import "./globals.css";

import { Metadata } from "next";
import Link from "next/link";
import localFont from "next/font/local";
import { JetBrains_Mono } from "next/font/google";

import clsx from "clsx";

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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={clsx(
          SaansFont.className,
          JetBrainsMonoFont.variable,
          "bg-slate-50 text-slate-950"
        )}
      >
        <div className="max-w-4xl mx-auto px-6 sm:px-10">
          <header className="pt-8 md:pt-14 pb-8 flex items-center justify-between">
            <Link
              href="/"
              aria-label="Tushar Agrawal — Home"
              className="text-base font-mono font-semibold tracking-tight text-slate-950 hover:text-slate-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-4 rounded-sm"
            >
              ta
            </Link>
            <nav
              aria-label="Primary"
              className="flex items-center gap-6 text-xs font-mono text-slate-500"
            >
              <Link
                href="/#work"
                className="hover:text-slate-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-4 rounded-sm"
              >
                Work
              </Link>
              <Link
                href="/#background"
                className="hover:text-slate-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-4 rounded-sm"
              >
                Background
              </Link>
              <Link
                href="/#blog"
                className="hover:text-slate-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-4 rounded-sm"
              >
                Blog
              </Link>
              <Link
                href="/#contact"
                className="hover:text-slate-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-4 rounded-sm"
              >
                Contact
              </Link>
            </nav>
          </header>
          {children}
          <footer className="border-t border-slate-200/80 py-8 mt-8 text-slate-500 font-mono text-xs tracking-tight flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
            <p>&copy; {new Date().getFullYear()} / Tushar Agrawal</p>
            <Link
              href="https://github.com/tusharag6/portfolio"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-950 transition-colors inline-flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-4 rounded-sm"
            >
              View source <span aria-hidden="true">↗</span>
            </Link>
          </footer>
        </div>
      </body>
    </html>
  );
}
