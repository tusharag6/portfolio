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
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={clsx(
          SaansFont.className,
          JetBrainsMonoFont.variable,
          SatisfyFont.variable,
          "min-h-screen bg-slate-50 text-slate-950 dark:bg-[#131313] dark:text-[#f2efe8] dark:bg-[radial-gradient(ellipse_75%_40%_at_50%_-10%,rgba(239,211,149,0.08),transparent)] transition-colors duration-200"
        )}
      >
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
