import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy - Tushar Agrawal",
  description:
    "Privacy note for Tushar Agrawal's personal engineering portfolio.",
};

export default function PrivacyPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="pt-4 pb-14 max-w-2xl outline-none"
    >
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-[#a4a4a4] hover:text-slate-950 dark:hover:text-[#efd395] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-4 focus-visible:ring-offset-slate-50 dark:focus-visible:ring-offset-[#131313] rounded-sm"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        Back home
      </Link>

      <header className="mt-8">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 dark:text-[#f2efe8]">
          Privacy
        </h1>
        <p className="mt-2.5 text-base sm:text-lg text-slate-600 dark:text-[#a4a4a4] leading-relaxed">
          This is a static personal portfolio with zero tracking or visitor
          profiling.
        </p>
      </header>

      <div className="mt-8 space-y-5 text-base text-slate-700 dark:text-[#c7c4bc] leading-relaxed">
        <p>
          This website does not use third-party analytics, advertising scripts,
          tracking pixels, or marketing cookies. There are no user accounts,
          contact forms, or databases collecting your browsing activity.
        </p>
        <p>
          The only information stored in your browser is your light or dark
          theme preference under{" "}
          <code className="font-mono text-sm bg-slate-100 dark:bg-[#262625] px-1.5 py-0.5 rounded">
            localStorage
          </code>{" "}
          (<code className="font-mono text-sm">theme</code>), which never leaves
          your device.
        </p>
        <p>
          If you choose to reach out via{" "}
          <a
            href={`mailto:${SITE_EMAIL}`}
            className="text-slate-950 dark:text-[#efd395] underline decoration-slate-300 dark:decoration-[#efd395]/45 underline-offset-4 hover:decoration-slate-950 dark:hover:decoration-[#efd395] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50 dark:focus-visible:ring-offset-[#131313] rounded-sm"
          >
            {SITE_EMAIL}
          </a>
          , your message is handled directly via email outside this site.
        </p>
      </div>
    </main>
  );
}
