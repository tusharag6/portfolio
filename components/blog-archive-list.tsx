"use client";
import Link from "next/link";
import React, { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import type { BlogPostMeta } from "@/lib/blog";
import { formatPostDate } from "@/lib/date";
import {
  EASE_FLUID,
  SPRING_PILL,
  STAGGER_ITEM,
  makeStaggerContainer,
} from "@/lib/motion";

const listVariants = makeStaggerContainer(0.04, 0.02);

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
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.36, ease: EASE_FLUID }}
        className="mt-8 rounded-xl border border-dashed border-slate-300/90 dark:border-[#4b4a48]/80 bg-white/70 dark:bg-[#1b1b1a] p-6 max-w-2xl"
      >
        <span className="inline-flex items-center rounded-full bg-slate-100 dark:bg-[#262625] px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-600 dark:text-[#efd395]">
          Publishing soon
        </span>
        <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-[#a4a4a4] leading-relaxed">
          No articles published yet. <a className="inline-flex items-center underline" href="/rss.xml">Subscribe via RSS</a> for new posts.
        </p>
      </motion.div>
    );
  }

  return (
    <div className="mt-6">
      {tags.length > 0 && (
        <div
          role="group"
          aria-label="Filter posts by tag"
          className="flex flex-wrap gap-2 pb-4"
        >
          {[{ key: "all", label: `All (${posts.length})` }, ...tags.map((t) => ({ key: t, label: t }))].map(
            ({ key, label }) => {
              const active = selectedTag === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedTag(key)}
                  aria-pressed={active}
                  className={`relative rounded-full px-3 py-1 font-mono text-xs transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] ${
                    active
                      ? "text-white dark:text-[#131313] font-medium"
                      : "border border-slate-200 dark:border-[#4b4a48]/80 bg-white dark:bg-[#262625] text-slate-600 dark:text-[#a4a4a4] hover:text-slate-950 dark:hover:text-[#f2efe8]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="blog-tag-pill"
                      transition={SPRING_PILL}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-slate-950 dark:bg-[#efd395]"
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </button>
              );
            }
          )}
        </div>
      )}

      <motion.ul
        key={selectedTag}
        variants={listVariants}
        initial="hidden"
        animate="visible"
        className="max-w-3xl divide-y divide-slate-200/80 dark:divide-[#4b4a48]/50"
      >
        {filteredPosts.map((post) => (
          <motion.li key={post.slug} variants={STAGGER_ITEM} className="py-6">
            <Link
              href={`/blog/${post.slug}`}
              className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-4 dark:focus-visible:ring-offset-[#131313] rounded-md"
            >
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-500 dark:text-[#92908c]">
                <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                <span aria-hidden="true">·</span>
                <span>{post.readingTime}</span>
              </div>

              <div className="mt-1.5 flex items-baseline justify-between gap-4">
                <h2 className="text-xl font-semibold tracking-tight text-slate-950 dark:text-[#f2efe8] group-hover:text-slate-700 dark:group-hover:text-[#efd395] transition-colors">
                  {post.title}
                </h2>
                <ArrowRight
                  className="w-4 h-4 text-slate-600 dark:text-[#92908c] shrink-0 transition-transform duration-200 group-hover:text-slate-950 dark:group-hover:text-[#efd395] group-hover:translate-x-0.5"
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
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
}
