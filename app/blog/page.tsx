import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getPublishedPosts } from "@/lib/blog";
import { formatPostDate } from "@/lib/date";

export const metadata: Metadata = {
  title: "Blog — Tushar Agrawal",
  description:
    "Notes on full-stack engineering, cryptography, real-time apps, and projects.",
};

export default function BlogIndexPage() {
  const posts = getPublishedPosts();

  return (
    <main className="pt-4 pb-14">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 hover:text-slate-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-4 rounded-sm"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        Back home
      </Link>

      <header className="mt-8 pb-8 border-b border-slate-200/80">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950">
          Blog
        </h1>
        <p className="mt-2.5 text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
          Notes on full-stack engineering, cryptography implementations, and
          lessons from building side projects.
        </p>
      </header>

      {posts.length === 0 ? (
        <div className="mt-8 rounded-xl border border-dashed border-slate-300/90 bg-white/70 p-6 max-w-2xl">
          <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-600">
            Publishing soon
          </span>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            No articles published yet—first posts are on the way over the next
            few days.
          </p>
        </div>
      ) : (
        <ul className="mt-6 divide-y divide-slate-200/80 max-w-3xl">
          {posts.map((post) => (
            <li key={post.slug} className="py-6 first:pt-2">
              <Link
                href={`/blog/${post.slug}`}
                className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-4 rounded-md"
              >
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-500">
                  <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                  <span aria-hidden="true">·</span>
                  <span>{post.readingTime}</span>
                </div>

                <div className="mt-1.5 flex items-baseline justify-between gap-4">
                  <h2 className="text-xl font-semibold tracking-tight text-slate-950 group-hover:text-slate-700 transition-colors">
                    {post.title}
                  </h2>
                  <ArrowRight
                    className="w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 group-hover:text-slate-950 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>

                {post.summary && (
                  <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {post.summary}
                  </p>
                )}

                {post.tags.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] text-slate-600 bg-slate-100 px-2 py-0.5 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
