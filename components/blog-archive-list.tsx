"use client";
import Link from "next/link";
import React, { useMemo } from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import type { BlogPostMeta } from "@/lib/blog";
import { formatPostDate } from "@/lib/date";
import {
  SPRING_PILL,
  STAGGER_ITEM,
  makeStaggerContainer,
} from "@/lib/motion";

const listVariants = makeStaggerContainer(0.04, 0.02);

export default function BlogArchiveList({
  posts,
  query,
}: {
  posts: BlogPostMeta[];
  query: Record<string, string | string[] | undefined>;
}) {
  const tags = useMemo(() => {
    const set = new Set<string>();
    for (const post of posts) {
      for (const tag of post.tags) {
        set.add(tag);
      }
    }
    return Array.from(set);
  }, [posts]);

  const tagParam = Array.isArray(query.tag) ? query.tag[0] : query.tag;
  const selectedTag = tagParam && tags.includes(tagParam) ? tagParam : null;
  const filterQuery = { ...query };
  delete filterQuery.tag;
  const filteredPosts = selectedTag
    ? posts.filter((post) => post.tags.includes(selectedTag))
    : posts;

  return (
    <div className="mt-6">
      {tags.length > 0 && (
        <div
          role="group"
          aria-label="Filter posts by tag"
          className="flex flex-wrap gap-2 pb-4"
        >
          {[{ key: null, label: `All (${posts.length})` }, ...tags.map((t) => ({ key: t, label: t }))].map(
            ({ key, label }) => {
              const active = selectedTag === key;
              return (
                <Link
                  key={key === null ? "all-posts" : `tag-${key}`}
                  href={{ pathname: "/blog", query: key === null ? filterQuery : { ...filterQuery, tag: key } }}
                  scroll={false}
                  aria-current={active ? "true" : undefined}
                  className={`relative inline-flex items-center rounded-full px-3 py-1 font-mono text-xs transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] ${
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
                </Link>
              );
            }
          )}
        </div>
      )}

      <p className="sr-only" role="status" aria-live="polite">
        {filteredPosts.length} {filteredPosts.length === 1 ? "post" : "posts"}{selectedTag ? ` tagged ${selectedTag}` : ""}
      </p>
      <motion.ul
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
