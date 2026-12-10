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
  // Server-only env names (no NEXT_PUBLIC_ prefix). The browser still needs them to talk to
  // Supabase, so they are handed to the client as props — safe: the anon key is public by design
  // and row-level security protects the data.
  const url = process.env.SUPABASE_URL;
  const anonKey = process.env.SUPABASE_ANON_KEY;
  const syncConfig = url && anonKey ? { url, anonKey } : null;

  return (
    <main id="main-content" tabIndex={-1} className="pt-4 pb-14 outline-none">
      <BackLink href="/">Back home</BackLink>
      <header className="mt-8">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-balance">Revise</h1>
        <p className="mt-2.5 text-base text-slate-600 dark:text-[color:var(--ax-muted)] max-w-prose">
          DSA flashcards for short pockets of time.
        </p>
      </header>
      <RevisionDeck cards={cards} syncConfig={syncConfig} />
    </main>
  );
}
