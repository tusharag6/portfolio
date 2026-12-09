"use client";
import EmptyBlogState from "@/components/empty-blog-state";
import Link from "next/link";
import React from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { FOCUS_RING_LINK } from "@/components/ui/styles";
import type { BlogPostMeta } from "@/lib/blog";
import { cn } from "@/lib/utils";
import { formatPostDate } from "@/lib/date";
import {
  SECTION_REVEAL,
  STAGGER_ITEM,
  VIEWPORT_ONCE,
  makeStaggerContainer,
} from "@/lib/motion";

const listVariants = makeStaggerContainer(0.05, 0.05);

const Blogs = ({ posts = [] }: { posts?: BlogPostMeta[] }) => {
  const latestPosts = posts.slice(0, 3);

  return (
    <section id="blog" className="pb-14 mb-14 scroll-mt-10">
      <motion.div
        {...SECTION_REVEAL}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10"
      >
        <div>
          <h2 className="font-semibold text-2xl tracking-tight text-slate-950 dark:text-[color:var(--ax-ink)]">
            Blog
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-[color:var(--ax-muted)] leading-relaxed max-w-xs">
            Notes on engineering, side projects, and lessons from building.
          </p>

          {posts.length > 0 && (
            <Link
              href="/blog"
              className={cn(
                "group mt-4 inline-flex items-center gap-1 font-mono text-xs text-slate-600 dark:text-[color:var(--ax-muted)] hover:text-slate-950 dark:hover:text-[color:var(--ax-accent)] transition-colors",
                FOCUS_RING_LINK
              )}
            >
              All posts ({posts.length})
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          )}
        </div>

        <div className="md:col-span-2">
          {latestPosts.length === 0 ? (
            <EmptyBlogState />
          ) : (
            <motion.ul
              variants={listVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="divide-y divide-slate-200/80 dark:divide-[var(--ax-line)]/55"
            >
              {latestPosts.map((post, index) => (
                <motion.li
                  key={post.slug}
                  variants={STAGGER_ITEM}
                  className={index === 0 ? "pb-5" : "pt-5 pb-5 last:pb-0"}
                >
                  <Link
                    href={`/blog/${post.slug}`}
                    className={cn("group block rounded-md", FOCUS_RING_LINK)}
                  >
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-500 dark:text-[color:var(--ax-subtle)]">
                      <time dateTime={post.date}>
                        {formatPostDate(post.date)}
                      </time>
                      <span aria-hidden="true">·</span>
                      <span>{post.readingTime}</span>
                    </div>
                    <div className="mt-1 flex items-baseline justify-between gap-4">
                      <h3 className="text-base sm:text-lg font-medium text-slate-950 dark:text-[color:var(--ax-ink)] group-hover:text-slate-700 dark:group-hover:text-[color:var(--ax-accent)] transition-colors text-balance">
                        {post.title}
                      </h3>
                      <ArrowRight
                        className="w-4 h-4 text-slate-600 dark:text-[color:var(--ax-subtle)] shrink-0 transition-transform duration-200 group-hover:text-slate-950 dark:group-hover:text-[color:var(--ax-accent)] group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                    {post.summary && (
                      <p className="mt-1.5 text-sm text-slate-600 dark:text-[color:var(--ax-muted)] leading-relaxed text-pretty">
                        {post.summary}
                      </p>
                    )}
                  </Link>
                </motion.li>
              ))}
            </motion.ul>
          )}
        </div>
      </motion.div>
    </section>
  );
};

export default Blogs;
