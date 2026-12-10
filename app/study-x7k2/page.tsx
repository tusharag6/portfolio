import type { Metadata } from "next";
import { BackLink } from "@/components/ui/back-link";
import RevisionDeck from "@/components/revision-deck";
import { getCards } from "@/lib/revision/load";

// Private page: unlinked, unlisted, and asks crawlers to stay away.
export const metadata: Metadata = {
  title: "Revise",
  robots: { index: false, follow: false, nocache: true },
};

export default async function RevisePage() {
  const cards = await getCards();

  return (
    <main id="main-content" tabIndex={-1} className="pt-4 pb-14 outline-none">
      <BackLink href="/">Back home</BackLink>
      <header className="mt-8">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-balance">Revise</h1>
        <p className="mt-2.5 text-base text-slate-600 dark:text-[color:var(--ax-muted)] max-w-prose">
          DSA flashcards for short pockets of time.
        </p>
      </header>
      <RevisionDeck cards={cards} />
    </main>
  );
}
