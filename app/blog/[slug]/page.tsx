import "katex/dist/katex.min.css";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { BackLink } from "@/components/ui/back-link";
import { Badge } from "@/components/ui/badge";
import { FOCUS_RING, FOCUS_RING_LINK } from "@/components/ui/styles";
import {
  getPublishedPostBySlug,
  getPublishedPosts,
} from "@/lib/blog";
import { formatPostDate } from "@/lib/date";
import { getProjectBySlug } from "@/lib/projects";
import { cn } from "@/lib/utils";
import BlogReadingProgress from "@/components/blog-reading-progress";
import BlogArticleBody from "@/components/blog-article-body";
import ArticleLink from "@/components/article-link";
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
  const editorial = slug === "implementing-cp-abe";
  const hasToc = !editorial && post.headings.length >= 2;

  return (
    <main id="main-content" tabIndex={-1} className="pt-4 pb-14 outline-none">

      <BackLink href="/blog">All posts</BackLink>

      <div className={hasToc || editorial ? "mt-8" : "mt-8 max-w-prose"}>
        <BlogReadingProgress
          className={
            editorial ? "editorial-article min-w-0" : hasToc
              ? "min-w-0 lg:grid lg:grid-cols-[minmax(0,65ch)_208px] lg:justify-between lg:gap-x-10 lg:items-start lg:[&>*:not(aside)]:col-start-1"
              : "min-w-0"
          }
        >
          {editorial ? (
            <header className="py-8 text-left">
              <h1 className="text-balance text-4xl leading-tight tracking-tight sm:text-5xl">
                {post.title}
              </h1>
            </header>
          ) : (
            <header className="pb-6 border-b border-slate-200/80 dark:border-[var(--ax-line)]/45">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-500 dark:text-[color:var(--ax-subtle)]">
                <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                <span aria-hidden="true">·</span>
                <span>{post.readingTime}</span>
              </div>

              <h1 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 dark:text-[color:var(--ax-ink)] leading-[1.15] text-balance break-words">
                {post.title}
              </h1>

              {post.summary && (
                <p className="mt-3.5 text-lg text-slate-600 dark:text-[color:var(--ax-muted)] leading-relaxed text-pretty">
                  {post.summary}
                </p>
              )}

              {(post.tags.length > 0 || linkedProject) && (
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  {post.tags.map((tag) => (
                    <Badge key={tag} variant="tagOutline" size="sm">
                      {tag}
                    </Badge>
                  ))}

                  {linkedProject && (
                    <Badge
                      asChild
                      variant="tech"
                      size="sm"
                      className={cn(
                        "text-slate-700 dark:text-[color:var(--ax-accent)] hover:bg-slate-200/70 dark:hover:border-[var(--ax-accent)]/50 transition-colors",
                        FOCUS_RING
                      )}
                    >
                      <Link href={`/projects/${linkedProject.slug}`}>
                        Project: {linkedProject.title}
                        <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                      </Link>
                    </Badge>
                  )}
                </div>
              )}
            </header>
          )}

          {hasToc && (
            <aside className="mt-6 lg:mt-0 lg:col-start-2 lg:row-start-1 lg:row-span-4 lg:sticky lg:top-10">
              <BlogToc headings={post.headings} />
            </aside>
          )}

          {editorial && (
            <div className="article-meta flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-muted-foreground">
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              <span>{post.readingTime}</span>
              <ArticleLink />
            </div>
          )}

          <BlogArticleBody html={post.contentHtml} />

          <nav
            aria-label="Article navigation"
            className={cn(
              "mt-8 pt-6 flex items-center justify-between font-mono text-xs text-slate-500 dark:text-[color:var(--ax-muted)]",
              !editorial && "border-t border-slate-200/80 dark:border-[var(--ax-line)]/55"
            )}
          >
            <Link
              href="/blog"
              className={cn(
                "group inline-flex items-center gap-1.5 hover:text-slate-950 dark:hover:text-[color:var(--ax-accent)] transition-colors",
                FOCUS_RING_LINK
              )}
            >
              <ArrowLeft
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              All posts
            </Link>
            <Link
              href="/"
              className={cn(
                "inline-flex items-center hover:text-slate-950 dark:hover:text-[color:var(--ax-accent)] transition-colors",
                FOCUS_RING_LINK
              )}
            >
              Home
            </Link>
          </nav>
        </BlogReadingProgress>
      </div>
    </main>
  );
}
