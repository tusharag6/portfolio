import type { Metadata } from "next";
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
import { BackLink } from "@/components/ui/back-link";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { PillButton } from "@/components/ui/pill-button";
import {
  FOCUS_RING,
  FOCUS_RING_LINK,
} from "@/components/ui/styles";
import { getProjectBySlug, projects } from "@/lib/projects";
import { getPublishedPosts } from "@/lib/blog";
import { cn } from "@/lib/utils";
import ProjectGallery from "@/components/project-gallery";
import ProjectPreview from "@/components/project-preview";
import CopyEmailLink from "@/components/copy-email-link";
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
    return { title: "Project not found - Tushar Agrawal" };
  }

  return {
    title: `${project.title} - Tushar Agrawal`,
    description: project.description,
    openGraph: {
      title: `${project.title} - Tushar Agrawal`,
      description: project.description,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} - Tushar Agrawal`,
      description: project.description,
    },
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
    <main id="main-content" tabIndex={-1} className="pt-4 pb-14 outline-none">
      <BackLink href="/#projects">Back to projects</BackLink>

      <header className="mt-8">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 dark:text-[color:var(--ax-ink)] text-balance">
            {project.title}
          </h1>
          {project.featured && (
            <Badge variant="accent" size="sm">
              Featured
            </Badge>
          )}
          {project.wip && (
            <Badge variant="status" size="sm">
              Active
            </Badge>
          )}
          {project.privateRepo && (
            <Badge variant="mutedPill" size="sm">
              <Lock className="w-3 h-3" aria-hidden="true" />
              Private repo
            </Badge>
          )}
        </div>

        <p className="mt-3 text-lg sm:text-xl text-slate-600 dark:text-[color:var(--ax-muted)] leading-relaxed max-w-2xl text-pretty">
          {project.tagline}
        </p>

        {!project.repoUrl && !project.secondaryRepoUrl && (
          <p className="mt-4 text-sm text-slate-600 dark:text-[color:var(--ax-muted)]">
            Private repository. <CopyEmailLink label="Request a walkthrough" />.
          </p>
        )}
        {(project.repoUrl || project.secondaryRepoUrl) && (
          <div className="mt-6 flex flex-wrap gap-3">
            {project.repoUrl && (
              <PillButton asChild variant="primary" size="default">
                <Link
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View source
                  <ArrowUpRight
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </PillButton>
            )}
            {project.secondaryRepoUrl && (
              <PillButton asChild variant="secondary" size="default">
                <Link
                  href={project.secondaryRepoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {project.secondaryRepoLabel ?? "Related repo"}
                  <ArrowUpRight
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </PillButton>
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
        <ProjectPreview
          src={project.image}
          alt={project.imageAlt}
          title={project.title}
        />
      )}

      {/* Structured project write-up with full-width toggle */}
      <ProjectDetailsLayout
        mainContent={
          <>
            <section>
              <h2 className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-[color:var(--ax-accent)]">
                Background & problem
              </h2>
              <p className="mt-2.5 text-base text-slate-700 dark:text-[color:var(--ax-body)] leading-relaxed text-pretty">
                {project.context}
              </p>
            </section>

            <section>
              <h2 className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-[color:var(--ax-accent)]">
                How it works
              </h2>
              <p className="mt-2.5 text-base text-slate-700 dark:text-[color:var(--ax-body)] leading-relaxed text-pretty">
                {project.overview}
              </p>
            </section>

            <section>
              <h2 className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-[color:var(--ax-accent)]">
                Key implementation
              </h2>
              <ul className="mt-3 space-y-2.5">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700 dark:text-[color:var(--ax-body)] leading-relaxed text-pretty"
                  >
                    <span
                      className="mt-2.5 h-1.5 w-1.5 rounded-full bg-slate-400 dark:bg-[var(--ax-accent)] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {project.papers && project.papers.length > 0 && (
              <section>
                <h2 className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-[color:var(--ax-accent)]">
                  Research papers implemented
                </h2>
                <div className="mt-3 space-y-3">
                  {project.papers.map((paper) => (
                    <Card
                      key={paper.url}
                      asChild
                      variant="interactive"
                      radius="xl"
                      className={cn("group block p-4 hover:shadow-xs", FOCUS_RING)}
                    >
                      <Link
                        href={paper.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-2.5">
                            <FileText
                              className="w-4 h-4 text-slate-600 dark:text-[color:var(--ax-subtle)] mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                            <div>
                              <h3 className="text-sm sm:text-base font-medium text-slate-950 dark:text-[color:var(--ax-ink)] group-hover:text-slate-700 dark:group-hover:text-[color:var(--ax-accent)] text-balance">
                                {paper.title}
                              </h3>
                              <p className="mt-0.5 font-mono text-[11px] text-slate-500 dark:text-[color:var(--ax-subtle)]">
                                {paper.authors} · {paper.venue}
                              </p>
                            </div>
                          </div>
                          <ArrowUpRight
                            className="w-4 h-4 text-slate-600 dark:text-[color:var(--ax-subtle)] shrink-0 transition-transform duration-200 group-hover:text-slate-950 dark:group-hover:text-[color:var(--ax-accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="mt-2.5 text-sm text-slate-600 dark:text-[color:var(--ax-muted)] leading-relaxed text-pretty pl-6.5">
                          {paper.role}
                        </p>
                      </Link>
                    </Card>
                  ))}
                </div>
              </section>
            )}
          </>
        }
        stackSection={
          <section>
            <h2 className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-[color:var(--ax-accent)]">
              Stack
            </h2>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <Badge key={tech} variant="tech" size="mdText">
                  {tech}
                </Badge>
              ))}
            </div>
          </section>
        }
        articleSection={
          activeArticle ? (
            <section>
              <h2 className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-[color:var(--ax-accent)]">
                Write-up
              </h2>
              {activeArticle.status === "planned" ? (
                <Card variant="dashed" radius="xl" className="mt-3 p-4">
                  <Badge variant="accent" size="sm">
                    Planned article
                  </Badge>
                  <h3 className="mt-2.5 text-sm font-medium text-slate-950 dark:text-[color:var(--ax-ink)] leading-snug text-balance">
                    {activeArticle.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 dark:text-[color:var(--ax-muted)] leading-relaxed text-pretty">
                    {activeArticle.summary}
                  </p>
                </Card>
              ) : (
                <Card
                  asChild
                  variant="interactive"
                  radius="xl"
                  className={cn(
                    "group mt-3 block p-4 hover:shadow-xs",
                    FOCUS_RING
                  )}
                >
                  <Link href={activeArticle.href}>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-500 dark:text-[color:var(--ax-muted)]">
                        <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                        Article
                      </span>
                      <ArrowRight
                        className="w-3.5 h-3.5 text-slate-600 dark:text-[color:var(--ax-subtle)] transition-transform duration-200 group-hover:text-slate-950 dark:group-hover:text-[color:var(--ax-accent)] group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-2 text-sm font-medium text-slate-950 dark:text-[color:var(--ax-ink)] leading-snug text-balance">
                      {activeArticle.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-600 dark:text-[color:var(--ax-muted)] leading-relaxed text-pretty">
                      {activeArticle.summary}
                    </p>
                  </Link>
                </Card>
              )}
            </section>
          ) : undefined
        }
      />

      {/* Sibling navigation */}
      <nav
        aria-label="Project navigation"
        className="mt-8 border-t border-slate-200/80 dark:border-[var(--ax-line)]/55 pt-8 flex items-center justify-between gap-4"
      >
        {prevProject ? (
          <Link
            href={`/projects/${prevProject.slug}`}
            className={cn(
              "group inline-flex min-w-0 max-w-[48%] items-center gap-2 text-sm text-slate-600 dark:text-[color:var(--ax-muted)] hover:text-slate-950 dark:hover:text-[color:var(--ax-ink)] transition-colors",
              FOCUS_RING_LINK
            )}
          >
            <ArrowLeft
              className="w-4 h-4 shrink-0 transition-transform group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <span className="min-w-0">
              <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-600 dark:text-[color:var(--ax-subtle)]">
                Previous
              </span>
              <span className="block font-medium truncate">
                {prevProject.title}
              </span>
            </span>
          </Link>
        ) : (
          <span />
        )}

        {nextProject ? (
          <Link
            href={`/projects/${nextProject.slug}`}
            className={cn(
              "group inline-flex min-w-0 max-w-[48%] items-center gap-2 text-right text-sm text-slate-600 dark:text-[color:var(--ax-muted)] hover:text-slate-950 dark:hover:text-[color:var(--ax-ink)] transition-colors",
              FOCUS_RING_LINK
            )}
          >
            <span className="min-w-0">
              <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-600 dark:text-[color:var(--ax-subtle)]">
                Next
              </span>
              <span className="block font-medium truncate">
                {nextProject.title}
              </span>
            </span>
            <ArrowRight
              className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5"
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
