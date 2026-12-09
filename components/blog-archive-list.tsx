"use client";
import Link from "next/link";
import React, { useMemo } from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { FOCUS_RING, FOCUS_RING_LINK } from "@/components/ui/styles";
import type { BlogPostMeta } from "@/lib/blog";
import { cn } from "@/lib/utils";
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
  const unknownTag = Boolean(tagParam && !tags.includes(tagParam));
  const filterQuery = { ...query };
  delete filterQuery.tag;
  const filteredPosts = selectedTag
    ? posts.filter((post) => post.tags.includes(selectedTag))
    : posts;

  return (
    <div className="mt-6">
      {unknownTag && (
        <p
          role="status"
          className="mb-4 rounded-lg border border-slate-200/90 bg-white px-3.5 py-2.5 text-xs font-mono text-slate-600 dark:border-[#4b4a48]/60 dark:bg-[#1b1b1a] dark:text-[#a4a4a4]"
        >
          No posts tagged &ldquo;{tagParam}&rdquo; — showing all posts.{" "}
          <Link
            href={{ pathname: "/blog", query: filterQuery }}
            className={cn(
              "underline underline-offset-4 text-slate-950 dark:text-[#efd395]",
              FOCUS_RING_LINK
            )}
          >
            Clear filter
          </Link>
        </p>
      )}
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
                  className={cn(
                    "relative inline-flex items-center rounded-full px-3 py-1 font-mono text-xs transition-colors cursor-pointer",
                    FOCUS_RING,
                    active
                      ? "text-white dark:text-[#131313] font-medium"
                      : "border border-slate-200 dark:border-[#4b4a48]/80 bg-white dark:bg-[#262625] text-slate-600 dark:text-[#a4a4a4] hover:text-slate-950 dark:hover:text-[#f2efe8]"
                  )}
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
              className={cn("group block rounded-md", FOCUS_RING_LINK)}
            >
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-500 dark:text-[#92908c]">
                <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                <span aria-hidden="true">·</span>
                <span>{post.readingTime}</span>
              </div>

              <div className="mt-1.5 flex items-baseline justify-between gap-4">
                <h2 className="text-xl font-semibold tracking-tight text-slate-950 dark:text-[#f2efe8] group-hover:text-slate-700 dark:group-hover:text-[#efd395] transition-colors text-balance">
                  {post.title}
                </h2>
                <ArrowRight
                  className="w-4 h-4 text-slate-600 dark:text-[#92908c] shrink-0 transition-transform duration-200 group-hover:text-slate-950 dark:group-hover:text-[#efd395] group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </div>

              {post.summary && (
                <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-[#a4a4a4] leading-relaxed text-pretty">
                  {post.summary}
                </p>
              )}

              {post.tags.length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-slate-500 dark:text-[#92908c]">
                  {post.tags.map((tag, index) => (
                    <React.Fragment key={tag}>
                      {index > 0 && <span aria-hidden="true">·</span>}
                      <span>{tag}</span>
                    </React.Fragment>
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
