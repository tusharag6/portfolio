import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  FileText,
  Lock,
} from "lucide-react";
import { getProjectBySlug, projects } from "@/lib/projects";
import { getPublishedPosts } from "@/lib/blog";
import ProjectGallery from "@/components/project-gallery";
import ProjectDetailsLayout from "@/components/project-details-layout";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project not found — Tushar Agrawal" };
  }

  return {
    title: `${project.title} — Tushar Agrawal`,
    description: project.description,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projectIndex = projects.findIndex((item) => item.slug === slug);
  const project = projects[projectIndex];

  if (!project) {
    notFound();
  }

  const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : null;
  const nextProject =
    projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null;

  const publishedPost = getPublishedPosts().find(
    (post) => post.project === project.slug
  );
  const activeArticle = publishedPost
    ? {
        title: publishedPost.title,
        summary: publishedPost.summary,
        href: `/blog/${publishedPost.slug}`,
        status: "published" as const,
      }
    : project.article;

  return (
    <main className="pt-4 pb-12">
      <Link
        href="/#work"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 hover:text-slate-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-4 rounded-sm"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        Back to work
      </Link>

      <header className="mt-8 pb-8 border-b border-slate-200/80">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950">
            {project.title}
          </h1>
          {project.featured && (
            <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-700">
              Featured
            </span>
          )}
          {project.wip && (
            <span className="inline-flex items-center rounded-full bg-amber-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-amber-800 ring-1 ring-inset ring-amber-600/20">
              Active
            </span>
          )}
          {project.privateRepo && (
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] text-slate-600">
              <Lock className="w-3 h-3" aria-hidden="true" />
              Private repo
            </span>
          )}
        </div>

        <p className="mt-3 text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl">
          {project.tagline}
        </p>

        {(project.repoUrl || project.secondaryRepoUrl) && (
          <div className="mt-6 flex flex-wrap gap-3">
            {project.repoUrl && (
              <Link
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 rounded-full bg-slate-950 hover:bg-slate-800 px-4 py-2 font-mono text-xs font-medium text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2"
              >
                View source
                <ArrowUpRight
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            )}
            {project.secondaryRepoUrl && (
              <Link
                href={project.secondaryRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white hover:bg-slate-100/70 px-4 py-2 font-mono text-xs font-medium text-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2"
              >
                {project.secondaryRepoLabel ?? "Related repo"}
                <ArrowUpRight
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            )}
          </div>
        )}
      </header>

      {/* Media: horizontal scrollable screens when available, single showcase otherwise */}
      {project.screens && project.screens.length > 0 ? (
        <ProjectGallery
          screens={project.screens}
          orientation={project.portraitImage ? "portrait" : "landscape"}
        />
      ) : (
        <div className="mt-8 rounded-2xl border border-slate-200/90 bg-slate-100/75 p-4 sm:p-8">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-sm">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 832px"
              className="object-cover object-top"
            />
          </div>
        </div>
      )}

      {/* Structured project write-up with full-width toggle */}
      <ProjectDetailsLayout
        mainContent={
          <>
            <section>
              <h2 className="font-mono text-xs uppercase tracking-wider text-slate-500">
                Background & problem
              </h2>
              <p className="mt-2.5 text-base text-slate-700 leading-relaxed">
                {project.context}
              </p>
            </section>

            <section>
              <h2 className="font-mono text-xs uppercase tracking-wider text-slate-500">
                How it works
              </h2>
              <p className="mt-2.5 text-base text-slate-700 leading-relaxed">
                {project.overview}
              </p>
            </section>

            <section>
              <h2 className="font-mono text-xs uppercase tracking-wider text-slate-500">
                Key implementation
              </h2>
              <ul className="mt-3 space-y-2.5">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700 leading-relaxed"
                  >
                    <span
                      className="mt-2.5 h-1.5 w-1.5 rounded-full bg-slate-400 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {project.papers && project.papers.length > 0 && (
              <section>
                <h2 className="font-mono text-xs uppercase tracking-wider text-slate-500">
                  Research papers implemented
                </h2>
                <div className="mt-3 space-y-3">
                  {project.papers.map((paper) => (
                    <Link
                      key={paper.url}
                      href={paper.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block rounded-xl border border-slate-200 bg-white p-4 hover:border-slate-300 hover:shadow-xs transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-2.5">
                          <FileText
                            className="w-4 h-4 text-slate-400 mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <div>
                            <h3 className="text-sm sm:text-base font-medium text-slate-950 group-hover:text-slate-700">
                              {paper.title}
                            </h3>
                            <p className="mt-0.5 font-mono text-[11px] text-slate-500">
                              {paper.authors} · {paper.venue}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight
                          className="w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 group-hover:text-slate-950 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed pl-6.5">
                        {paper.role}
                      </p>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </>
        }
        stackSection={
          <section>
            <h2 className="font-mono text-xs uppercase tracking-wider text-slate-500">
              Stack
            </h2>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-xs text-slate-700 bg-white border border-slate-200 px-2.5 py-1 rounded-md"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        }
        articleSection={
          activeArticle ? (
            <section>
              <h2 className="font-mono text-xs uppercase tracking-wider text-slate-500">
                Write-up
              </h2>
              <Link
                href={activeArticle.href}
                className="group mt-3 block rounded-xl border border-slate-200 bg-white p-4 hover:border-slate-300 hover:shadow-xs transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-500">
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    {activeArticle.status === "planned"
                      ? "Planned article"
                      : "Article"}
                  </span>
                  <ArrowRight
                    className="w-3.5 h-3.5 text-slate-400 transition-transform duration-200 group-hover:text-slate-950 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-2 text-sm font-medium text-slate-950 leading-snug">
                  {activeArticle.title}
                </h3>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  {activeArticle.summary}
                </p>
              </Link>
            </section>
          ) : undefined
        }
      />

      {/* Sibling navigation */}
      <nav
        aria-label="Project navigation"
        className="mt-8 flex items-center justify-between gap-4"
      >
        {prevProject ? (
          <Link
            href={`/projects/${prevProject.slug}`}
            className="group inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-4 rounded-sm"
          >
            <ArrowLeft
              className="w-4 h-4 transition-transform group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <span>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                Previous
              </span>
              <span className="font-medium">{prevProject.title}</span>
            </span>
          </Link>
        ) : (
          <span />
        )}

        {nextProject ? (
          <Link
            href={`/projects/${nextProject.slug}`}
            className="group inline-flex items-center gap-2 text-right text-sm text-slate-600 hover:text-slate-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-4 rounded-sm"
          >
            <span>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                Next
              </span>
              <span className="font-medium">{nextProject.title}</span>
            </span>
            <ArrowRight
              className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </main>
  );
}
