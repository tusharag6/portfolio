import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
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
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-[#a4a4a4] hover:text-slate-950 dark:hover:text-[#efd395] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-4 dark:focus-visible:ring-offset-[#131313] rounded-sm"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        Back home
      </Link>

      <header className="mt-8 pb-4">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 dark:text-[#f2efe8]">
          Blog
        </h1>
        <p className="mt-2.5 text-base sm:text-lg text-slate-600 dark:text-[#a4a4a4] max-w-2xl leading-relaxed">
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
