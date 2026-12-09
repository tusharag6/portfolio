import type { Metadata } from "next";
import { BackLink } from "@/components/ui/back-link";
import { getPublishedPosts } from "@/lib/blog";
import EmptyBlogState from "@/components/empty-blog-state";
import BlogArchiveList from "@/components/blog-archive-list";

export const metadata: Metadata = {
  title: "Blog - Tushar Agrawal",
  description:
    "Notes on full-stack engineering, cryptography, real-time apps, and projects.",
  openGraph: {
    title: "Blog - Tushar Agrawal",
    description:
      "Notes on full-stack engineering, cryptography, real-time apps, and projects.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog - Tushar Agrawal",
    description:
      "Notes on full-stack engineering, cryptography, real-time apps, and projects.",
  },
};

export default async function BlogIndexPage({ searchParams }: PageProps<"/blog">) {
  const posts = getPublishedPosts();

  return (
    <main id="main-content" tabIndex={-1} className="pt-4 pb-14 outline-none">
      <BackLink href="/">Back home</BackLink>

      <header className="mt-8 pb-4">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 dark:text-[color:var(--ax-ink)] text-balance">
          Blog
        </h1>
        <p className="mt-2.5 text-base sm:text-lg text-slate-600 dark:text-[color:var(--ax-muted)] max-w-prose leading-relaxed text-pretty">
          Notes on full-stack engineering, cryptography implementations, and
          lessons from building side projects.
        </p>
      </header>

      {posts.length > 0 ? (
        <BlogArchiveList posts={posts} query={await searchParams} />
      ) : (
        <div className="mt-8 max-w-2xl"><EmptyBlogState /></div>
      )}
    </main>
  );
}
