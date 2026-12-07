"use client";
import Link from "next/link";
import React from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import type { BlogPostMeta } from "@/lib/blog";
import { formatPostDate } from "@/lib/date";

const Blogs = ({ posts = [] }: { posts?: BlogPostMeta[] }) => {
  const latestPosts = posts.slice(0, 3);

  return (
    <section
      id="blog"
      className="pb-14 border-b border-slate-200/80 dark:border-[#4b4a48]/55 mb-14 scroll-mt-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        viewport={{ once: true, margin: "-30px" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10"
      >
        <div>
          <h2 className="font-semibold text-2xl tracking-tight text-slate-950 dark:text-[#f2efe8]">
            Blog
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-[#a4a4a4] leading-relaxed max-w-xs">
            Notes on engineering, side projects, and lessons from building.
          </p>
          {posts.length > 0 && (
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
          )}
        </div>

        <div className="md:col-span-2">
          {latestPosts.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300/90 dark:border-[#4b4a48]/80 bg-white/70 dark:bg-[#1b1b1a] p-6">
              <span className="inline-flex items-center rounded-full bg-slate-100 dark:bg-[#efd395]/12 dark:ring-1 dark:ring-inset dark:ring-[#efd395]/35 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-600 dark:text-[#efd395]">
                Publishing soon
              </span>
              <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-[#a4a4a4] leading-relaxed">
                No articles published yet—first posts are on the way over the
                next few days.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-200/80 dark:divide-[#4b4a48]/55">
              {latestPosts.map((post, index) => (
                <li
                  key={post.slug}
                  className={index === 0 ? "pb-5" : "pt-5 pb-5 last:pb-0"}
                >
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-4 dark:focus-visible:ring-offset-[#131313] rounded-md"
                  >
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-500 dark:text-[#777674]">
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
                        className="w-4 h-4 text-slate-400 dark:text-[#777674] shrink-0 transition-transform duration-200 group-hover:text-slate-950 dark:group-hover:text-[#efd395] group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                    {post.summary && (
                      <p className="mt-1.5 text-sm text-slate-600 dark:text-[#a4a4a4] leading-relaxed">
                        {post.summary}
                      </p>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </motion.div>
    </section>
  );
};

export default Blogs;
