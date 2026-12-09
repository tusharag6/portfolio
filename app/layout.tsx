import "./globals.css";

import { Metadata } from "next";
import localFont from "next/font/local";
import { JetBrains_Mono, Satisfy } from "next/font/google";
import clsx from "clsx";
import Footer from "@/components/footer";
import MotionProvider from "@/components/motion-provider";
import SiteHeader from "@/components/site-header";

const SaansFont = localFont({
  src: "./saans-font.woff2",
  display: "swap",
});

const JetBrainsMonoFont = JetBrains_Mono({
  display: "swap",
  variable: "--font-monospace",
  subsets: ["latin"],
});

const SatisfyFont = Satisfy({
  weight: "400",
  display: "swap",
  variable: "--font-signature",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Tushar Agrawal - Software Engineer & Full-Stack Developer",
  description:
    "Software Engineer at Capgemini in Bangalore building full-stack web and mobile applications.",
  openGraph: {
    title: "Tushar Agrawal - Software Engineer & Full-Stack Developer",
    description:
      "Software Engineer at Capgemini in Bangalore building full-stack web and mobile applications.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tushar Agrawal - Software Engineer & Full-Stack Developer",
    description:
      "Software Engineer at Capgemini in Bangalore building full-stack web and mobile applications.",
  },
};

const themeInitScript = `
(function() {
  var saved;
  try { saved = localStorage.getItem('theme'); } catch {}
  var isDark = saved === 'dark' || (saved !== 'light' && typeof window.matchMedia === 'function' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.toggle('dark', isDark);
  document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={clsx(
          SaansFont.className,
          JetBrainsMonoFont.variable,
          SatisfyFont.variable,
          "min-h-screen bg-slate-50 text-slate-950 dark:bg-[var(--ax-canvas)] dark:text-[color:var(--ax-ink)] transition-colors duration-200"
        )}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-slate-950 focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-medium focus:text-white focus:outline-none focus:ring-2 focus:ring-slate-950 focus:ring-offset-2 focus:ring-offset-slate-50 dark:focus:bg-[var(--ax-accent)] dark:focus:text-[color:var(--ax-btn-ink)] dark:focus:ring-[var(--ax-accent)] dark:focus:ring-offset-[var(--ax-canvas)]"
        >
          Skip to main content
        </a>
        <div className="max-w-4xl mx-auto px-6 sm:px-10">
          <MotionProvider>
            <SiteHeader />
            {children}
            <Footer />
          </MotionProvider>
        </div>
      </body>
    </html>
  );
}
