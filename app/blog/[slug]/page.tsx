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
    return { title: "Post not found — Tushar Agrawal" };
  }

  return {
    title: `${post.title} — Tushar Agrawal`,
    description: post.summary || post.title,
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

  return (
    <main className="pt-4 pb-14 max-w-3xl">
      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 hover:text-slate-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-4 rounded-sm"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        All posts
      </Link>

      <article className="mt-8">
        <header className="pb-8 border-b border-slate-200/80">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-500">
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readingTime}</span>
          </div>

          <h1 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 leading-tight">
            {post.title}
          </h1>

          {post.summary && (
            <p className="mt-3 text-lg text-slate-600 leading-relaxed">
              {post.summary}
            </p>
          )}

          <div className="mt-5 flex flex-wrap items-center gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[11px] text-slate-600 bg-white border border-slate-200 px-2.5 py-0.5 rounded-md"
              >
                {tag}
              </span>
            ))}

            {linkedProject && (
              <Link
                href={`/projects/${linkedProject.slug}`}
                className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-700 bg-slate-100 hover:bg-slate-200/70 px-2.5 py-0.5 rounded-md transition-colors"
              >
                Project: {linkedProject.title}
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </Link>
            )}
          </div>
        </header>

        <div
          className="prose-blog mt-8 pb-12 border-b border-slate-200/80"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />
      </article>

      <div className="mt-8 flex items-center justify-between font-mono text-xs text-slate-500">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 hover:text-slate-950 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          All posts
        </Link>
        <Link href="/" className="hover:text-slate-950 transition-colors">
          Home
        </Link>
      </div>
    </main>
  );
}
