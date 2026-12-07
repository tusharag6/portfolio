"use client";
import Link from "next/link";
import React, { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import type { BlogPostMeta } from "@/lib/blog";
import { formatPostDate } from "@/lib/date";

export default function BlogArchiveList({
  posts,
}: {
  posts: BlogPostMeta[];
}) {
  const [selectedTag, setSelectedTag] = useState<string>("all");

  const tags = useMemo(() => {
    const set = new Set<string>();
    for (const post of posts) {
      for (const tag of post.tags) {
        set.add(tag);
      }
    }
    return Array.from(set);
  }, [posts]);

  const filteredPosts = useMemo(() => {
    if (selectedTag === "all") return posts;
    return posts.filter((post) => post.tags.includes(selectedTag));
  }, [posts, selectedTag]);

  if (posts.length === 0) {
    return (
      <div className="mt-8 rounded-xl border border-dashed border-slate-300/90 dark:border-[#4b4a48]/80 bg-white/70 dark:bg-[#1b1b1a] p-6 max-w-2xl">
        <span className="inline-flex items-center rounded-full bg-slate-100 dark:bg-[#262625] px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-600 dark:text-[#efd395]">
          Publishing soon
        </span>
        <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-[#a4a4a4] leading-relaxed">
          No articles published yet—first posts are on the way over the next
          few days.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-6 max-w-3xl">
      {tags.length > 0 && (
        <div
          role="group"
          aria-label="Filter posts by tag"
          className="flex flex-wrap gap-2 pb-6 border-b border-slate-200/80 dark:border-[#4b4a48]/50"
        >
          <button
            type="button"
            onClick={() => setSelectedTag("all")}
            aria-pressed={selectedTag === "all"}
            className={`rounded-full px-3 py-1 font-mono text-xs transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] ${
              selectedTag === "all"
                ? "bg-slate-950 text-white dark:bg-[#efd395] dark:text-[#131313] font-medium"
                : "border border-slate-200 dark:border-[#4b4a48]/80 bg-white dark:bg-[#262625] text-slate-600 dark:text-[#a4a4a4] hover:text-slate-950 dark:hover:text-[#f2efe8]"
            }`}
          >
            All ({posts.length})
          </button>
          {tags.map((tag) => {
            const active = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(tag)}
                aria-pressed={active}
                className={`rounded-full px-3 py-1 font-mono text-xs transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] ${
                  active
                    ? "bg-slate-950 text-white dark:bg-[#efd395] dark:text-[#131313] font-medium"
                    : "border border-slate-200 dark:border-[#4b4a48]/80 bg-white dark:bg-[#262625] text-slate-600 dark:text-[#a4a4a4] hover:text-slate-950 dark:hover:text-[#f2efe8]"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      )}

      <ul className="divide-y divide-slate-200/80 dark:divide-[#4b4a48]/50">
        {filteredPosts.map((post) => (
          <li key={post.slug} className="py-6">
            <Link
              href={`/blog/${post.slug}`}
              className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-4 dark:focus-visible:ring-offset-[#131313] rounded-md"
            >
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-500 dark:text-[#777674]">
                <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                <span aria-hidden="true">·</span>
                <span>{post.readingTime}</span>
              </div>

              <div className="mt-1.5 flex items-baseline justify-between gap-4">
                <h2 className="text-xl font-semibold tracking-tight text-slate-950 dark:text-[#f2efe8] group-hover:text-slate-700 dark:group-hover:text-[#efd395] transition-colors">
                  {post.title}
                </h2>
                <ArrowRight
                  className="w-4 h-4 text-slate-400 dark:text-[#777674] shrink-0 transition-transform duration-200 group-hover:text-slate-950 dark:group-hover:text-[#efd395] group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </div>

              {post.summary && (
                <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-[#a4a4a4] leading-relaxed">
                  {post.summary}
                </p>
              )}

              {post.tags.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[11px] text-slate-600 dark:text-[#a4a4a4] bg-slate-100 dark:bg-[#1b1b1a] dark:border dark:border-[#4b4a48]/60 px-2 py-0.5 rounded"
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
    </div>
  );
}
