"use client";
import EmptyBlogState from "@/components/empty-blog-state";
import Link from "next/link";
import React from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import type { BlogPostMeta } from "@/lib/blog";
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
          <h2 className="font-semibold text-2xl tracking-tight text-slate-950 dark:text-[#f2efe8]">
            Blog
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-[#a4a4a4] leading-relaxed max-w-xs">
            Notes on engineering, side projects, and lessons from building.
          </p>

            <Link
              href="/blog"
              className="group mt-4 inline-flex items-center gap-1 font-mono text-xs text-slate-600 dark:text-[#a4a4a4] hover:text-slate-950 dark:hover:text-[#efd395] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-4 dark:focus-visible:ring-offset-[#131313] rounded-sm"
            >
              All posts ({posts.length})
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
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
              className="divide-y divide-slate-200/80 dark:divide-[#4b4a48]/55"
            >
              {latestPosts.map((post, index) => (
                <motion.li
                  key={post.slug}
                  variants={STAGGER_ITEM}
                  className={index === 0 ? "pb-5" : "pt-5 pb-5 last:pb-0"}
                >
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-4 dark:focus-visible:ring-offset-[#131313] rounded-md"
                  >
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-500 dark:text-[#92908c]">
                      <time dateTime={post.date}>
                        {formatPostDate(post.date)}
                      </time>
                      <span aria-hidden="true">·</span>
                      <span>{post.readingTime}</span>
                    </div>
                    <div className="mt-1 flex items-baseline justify-between gap-4">
                      <h3 className="text-base sm:text-lg font-medium text-slate-950 dark:text-[#f2efe8] group-hover:text-slate-700 dark:group-hover:text-[#efd395] transition-colors">
                        {post.title}
                      </h3>
                      <ArrowRight
                        className="w-4 h-4 text-slate-600 dark:text-[#92908c] shrink-0 transition-transform duration-200 group-hover:text-slate-950 dark:group-hover:text-[#efd395] group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                    {post.summary && (
                      <p className="mt-1.5 text-sm text-slate-600 dark:text-[#a4a4a4] leading-relaxed">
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
