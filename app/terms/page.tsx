import type { Metadata } from "next";
import Link from "next/link";
import { BackLink } from "@/components/ui/back-link";
import { INLINE_LINK } from "@/components/ui/styles";
import { REPO_URL, SITE_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms - Tushar Agrawal",
  description:
    "Terms of use and content notice for Tushar Agrawal's personal engineering portfolio.",
};

export default function TermsPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="pt-4 pb-14 max-w-xl outline-none"
    >
      <BackLink href="/">Back home</BackLink>

      <header className="mt-8">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 dark:text-[color:var(--ax-ink)] text-balance">
          Terms
        </h1>
        <p className="mt-2.5 text-base sm:text-lg text-slate-600 dark:text-[color:var(--ax-muted)] leading-relaxed text-pretty">
          Plain-English terms for reading and referencing this personal site.
        </p>
      </header>

      <div className="mt-8 space-y-5 text-base text-slate-700 dark:text-[color:var(--ax-body)] leading-relaxed [&_p]:text-pretty">
        <p>
          All essays, project write-ups, and site copy are provided as-is for
          informational reading. Code snippets and architecture notes reflect
          personal experiments and do not carry warranties.
        </p>
        <p>
          The portfolio source code is available on{" "}
          <Link
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={INLINE_LINK}
          >
            GitHub
          </Link>
          . Personal writings, photography, and project media remain © Tushar
          Agrawal unless noted otherwise in the linked repository.
        </p>
        <p>
          External links (GitHub, LinkedIn, X, Spotify, and academic papers)
          point to third-party services governed by their own terms and{" "}
          <Link href="/privacy" className={INLINE_LINK}>
            privacy policies
          </Link>
          . Questions can be sent to{" "}
          <a href={`mailto:${SITE_EMAIL}`} className={INLINE_LINK}>
            {SITE_EMAIL}
          </a>
          .
        </p>
      </div>
    </main>
  );
}
