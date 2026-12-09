import type { Metadata } from "next";
import { BackLink } from "@/components/ui/back-link";
import { INLINE_CODE, INLINE_LINK } from "@/components/ui/styles";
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
      className="pt-4 pb-14 max-w-xl outline-none"
    >
      <BackLink href="/">Back home</BackLink>

      <header className="mt-8">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 dark:text-[color:var(--ax-ink)] text-balance">
          Privacy
        </h1>
        <p className="mt-2.5 text-base sm:text-lg text-slate-600 dark:text-[color:var(--ax-muted)] leading-relaxed text-pretty">
          This is a static personal portfolio with zero tracking or visitor
          profiling.
        </p>
      </header>

      <div className="mt-8 space-y-5 text-base text-slate-700 dark:text-[color:var(--ax-body)] leading-relaxed [&_p]:text-pretty">
        <p>
          This website does not use third-party analytics, advertising scripts,
          tracking pixels, or marketing cookies. There are no user accounts,
          contact forms, or databases collecting your browsing activity.
        </p>
        <p>
          The only information stored in your browser is your light or dark
          theme preference under{" "}
          <code className={INLINE_CODE}>localStorage</code> (
          <code className={INLINE_CODE}>theme</code>), which never leaves your
          device.
        </p>
        <p>
          If you choose to reach out via{" "}
          <a href={`mailto:${SITE_EMAIL}`} className={INLINE_LINK}>
            {SITE_EMAIL}
          </a>
          , your message is handled directly via email outside this site.
        </p>
      </div>
    </main>
  );
}
