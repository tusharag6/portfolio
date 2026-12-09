import "katex/dist/katex.min.css";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  getPublishedPostBySlug,
  getPublishedPosts,
} from "@/lib/blog";
import { formatPostDate } from "@/lib/date";
import { getProjectBySlug } from "@/lib/projects";
import BlogReadingProgress from "@/components/blog-reading-progress";
import BlogArticleBody from "@/components/blog-article-body";
import BlogToc from "@/components/blog-toc";

export function generateStaticParams() {
  return getPublishedPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);

  if (!post) {
    return { title: "Post not found - Tushar Agrawal" };
  }

  return {
    title: `${post.title} - Tushar Agrawal`,
    description: post.summary || post.title,
    openGraph: {
      title: `${post.title} - Tushar Agrawal`,
      description: post.summary || post.title,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} - Tushar Agrawal`,
      description: post.summary || post.title,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const linkedProject = post.project ? getProjectBySlug(post.project) : null;
  const hasToc = post.headings.length >= 2;

  return (
    <>
      <main id="main-content" tabIndex={-1} className="pt-4 pb-14 outline-none">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-[#a4a4a4] hover:text-slate-950 dark:hover:text-[#efd395] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-4 dark:focus-visible:ring-offset-[#131313] rounded-sm"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          All posts
        </Link>

        <div
          className={
            hasToc
              ? "mt-8"
              : "mt-8 max-w-3xl"
          }
        >
          <BlogReadingProgress className={hasToc ? "min-w-0 lg:grid lg:grid-cols-[minmax(0,1fr)_208px] lg:gap-x-10 lg:items-start lg:[&>*:not(aside)]:col-start-1" : "min-w-0"}>
            <header className="pb-6">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-500 dark:text-[#92908c]">
                <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                <span aria-hidden="true">·</span>
                <span>{post.readingTime}</span>
              </div>

              <h1 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 dark:text-[#f2efe8] leading-tight">
                {post.title}
              </h1>

              {post.summary && (
                <p className="mt-3 text-lg text-slate-600 dark:text-[#a4a4a4] leading-relaxed">
                  {post.summary}
                </p>
              )}

              {(post.tags.length > 0 || linkedProject) && (
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[11px] text-slate-600 dark:text-[#a4a4a4] bg-white dark:bg-[#262625] border border-slate-200 dark:border-[#4b4a48]/70 px-2.5 py-0.5 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}

                  {linkedProject && (
                    <Link
                      href={`/projects/${linkedProject.slug}`}
                      className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-700 dark:text-[#efd395] bg-slate-100 dark:bg-[#262625] dark:border dark:border-[#4b4a48]/70 hover:bg-slate-200/70 dark:hover:border-[#efd395]/50 px-2.5 py-0.5 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50 dark:focus-visible:ring-offset-[#131313]"
                    >
                      Project: {linkedProject.title}
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              )}
            </header>

            {hasToc && (
              <aside className="mt-6 lg:col-start-2 lg:row-start-1 lg:row-span-4 lg:sticky lg:top-10">
                <BlogToc headings={post.headings} />
              </aside>
            )}

            <BlogArticleBody html={post.contentHtml} />

            <div className="mt-8 flex items-center justify-between font-mono text-xs text-slate-500 dark:text-[#a4a4a4]">
              <Link
                href="/blog"
                className="inline-flex items-center focus-visible:ring-2 gap-1.5 hover:text-slate-950 dark:hover:text-[#efd395] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                All posts
              </Link>
              <Link
                href="/"
                className="inline-flex items-center focus-visible:ring-2 hover:text-slate-950 dark:hover:text-[#efd395] transition-colors"
              >
                Home
              </Link>
            </div>
          </BlogReadingProgress>

        </div>
      </main>
    </>
  );
}
