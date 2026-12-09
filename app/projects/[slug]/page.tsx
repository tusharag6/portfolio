import { SITE_EMAIL } from "@/lib/site";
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
import { getProjectBySlug, projects } from "@/lib/projects";
import { getPublishedPosts } from "@/lib/blog";
import ProjectGallery from "@/components/project-gallery";
import ProjectPreview from "@/components/project-preview";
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
      <Link
        href="/#projects"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-[#a4a4a4] hover:text-slate-950 dark:hover:text-[#efd395] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-4 dark:focus-visible:ring-offset-[#131313] rounded-sm"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        Back to projects
      </Link>

      <header className="mt-8">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 dark:text-[#f2efe8]">
            {project.title}
          </h1>
          {project.featured && (
            <span className="inline-flex items-center rounded-full bg-slate-100 dark:bg-[#efd395]/12 dark:ring-1 dark:ring-inset dark:ring-[#efd395]/35 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:text-[#efd395]">
              Featured
            </span>
          )}
          {project.wip && (
            <span className="inline-flex items-center rounded-full bg-amber-50 dark:bg-[#efd395]/12 px-2.5 py-0.5 font-mono text-[11px] font-medium text-amber-800 dark:text-[#efd395] ring-1 ring-inset ring-amber-600/20 dark:ring-[#efd395]/35">
              Active
            </span>
          )}
          {project.privateRepo && (
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 dark:bg-[#262625] dark:border dark:border-[#4b4a48]/60 px-2.5 py-0.5 font-mono text-[11px] text-slate-600 dark:text-[#a4a4a4]">
              <Lock className="w-3 h-3" aria-hidden="true" />
              Private repo
            </span>
          )}
        </div>

        <p className="mt-3 text-lg sm:text-xl text-slate-600 dark:text-[#a4a4a4] leading-relaxed max-w-2xl">
          {project.tagline}
        </p>

        {!project.repoUrl && !project.secondaryRepoUrl && <p className="mt-4 text-sm">Private repository. <a className="inline-flex items-center underline" href={`mailto:${SITE_EMAIL}`}>Request a walkthrough</a>.</p>}
        {(project.repoUrl || project.secondaryRepoUrl) && (
          <div className="mt-6 flex flex-wrap gap-3">
            {project.repoUrl && (
              <Link
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 rounded-full bg-slate-950 hover:bg-slate-800 dark:bg-[#efd395] dark:hover:bg-[#f5dfa9] px-4 py-2 font-mono text-xs font-medium text-white dark:text-[#131313] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#131313]"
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
                className="group inline-flex items-center gap-1.5 rounded-full border border-slate-300 dark:border-[#4b4a48]/80 bg-white dark:bg-[#1b1b1a] hover:bg-slate-100/70 dark:hover:bg-[#262625] px-4 py-2 font-mono text-xs font-medium text-slate-800 dark:text-[#f2efe8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#131313]"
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
              <h2 className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-[#efd395]">
                Background & problem
              </h2>
              <p className="mt-2.5 text-base text-slate-700 dark:text-[#c7c4bc] leading-relaxed">
                {project.context}
              </p>
            </section>

            <section>
              <h2 className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-[#efd395]">
                How it works
              </h2>
              <p className="mt-2.5 text-base text-slate-700 dark:text-[#c7c4bc] leading-relaxed">
                {project.overview}
              </p>
            </section>

            <section>
              <h2 className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-[#efd395]">
                Key implementation
              </h2>
              <ul className="mt-3 space-y-2.5">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700 dark:text-[#c7c4bc] leading-relaxed"
                  >
                    <span
                      className="mt-2.5 h-1.5 w-1.5 rounded-full bg-slate-400 dark:bg-[#efd395] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {project.papers && project.papers.length > 0 && (
              <section>
                <h2 className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-[#efd395]">
                  Research papers implemented
                </h2>
                <div className="mt-3 space-y-3">
                  {project.papers.map((paper) => (
                    <Link
                      key={paper.url}
                      href={paper.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block rounded-xl border border-slate-200 dark:border-[#4b4a48]/60 bg-white dark:bg-[#262625]/95 dark:shadow-[inset_0_1px_0_rgba(239,211,149,0.08)] p-4 hover:border-slate-300 dark:hover:border-[#efd395]/45 hover:shadow-xs transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#131313]"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-2.5">
                          <FileText
                            className="w-4 h-4 text-slate-600 dark:text-[#92908c] mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <div>
                            <h3 className="text-sm sm:text-base font-medium text-slate-950 dark:text-[#f2efe8] group-hover:text-slate-700 dark:group-hover:text-[#efd395]">
                              {paper.title}
                            </h3>
                            <p className="mt-0.5 font-mono text-[11px] text-slate-500 dark:text-[#92908c]">
                              {paper.authors} · {paper.venue}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight
                          className="w-4 h-4 text-slate-600 dark:text-[#92908c] shrink-0 transition-transform duration-200 group-hover:text-slate-950 dark:group-hover:text-[#efd395] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-2.5 text-sm text-slate-600 dark:text-[#a4a4a4] leading-relaxed pl-6.5">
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
            <h2 className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-[#efd395]">
              Stack
            </h2>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-xs text-slate-700 dark:text-[#c7c4bc] bg-slate-100 dark:bg-[#262625] border border-slate-200 dark:border-[#4b4a48]/60 px-2.5 py-1 rounded-md"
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
              <h2 className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-[#efd395]">
                Write-up
              </h2>
              {activeArticle.status === "planned" ? <div className="mt-3 rounded-xl border border-slate-200 dark:border-[#4b4a48] p-4">
                <span className="font-mono text-xs">Planned article</span>
                <h3 className="mt-2 font-medium">{activeArticle.title}</h3>
                <p className="mt-1 text-sm">{activeArticle.summary}</p>
              </div> : <Link
                href={activeArticle.href}
                className="group mt-3 block rounded-xl border border-slate-200 dark:border-[#4b4a48]/60 bg-white dark:bg-[#262625]/95 dark:shadow-[inset_0_1px_0_rgba(239,211,149,0.08)] p-4 hover:border-slate-300 dark:hover:border-[#efd395]/45 hover:shadow-xs transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#131313]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-500 dark:text-[#a4a4a4]">
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    Article
                  </span>
                  <ArrowRight
                    className="w-3.5 h-3.5 text-slate-600 dark:text-[#92908c] transition-transform duration-200 group-hover:text-slate-950 dark:group-hover:text-[#efd395] group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-2 text-sm font-medium text-slate-950 dark:text-[#f2efe8] leading-snug">
                  {activeArticle.title}
                </h3>
                <p className="mt-1.5 text-xs text-slate-600 dark:text-[#a4a4a4] leading-relaxed">
                  {activeArticle.summary}
                </p>
              </Link>}
            </section>
          ) : undefined
        }
      />

      {/* Sibling navigation */}
      <nav
        aria-label="Project navigation"
        className="mt-8 border-t border-slate-200/80 dark:border-[#4b4a48]/55 pt-8 flex items-center justify-between gap-4"
      >
        {prevProject ? (
          <Link
            href={`/projects/${prevProject.slug}`}
            className="group inline-flex min-w-0 items-center gap-2 text-sm text-slate-600 dark:text-[#a4a4a4] hover:text-slate-950 dark:hover:text-[#f2efe8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-4 focus-visible:ring-offset-slate-50 dark:focus-visible:ring-offset-[#131313] rounded-sm"
          >
            <ArrowLeft
              className="w-4 h-4 shrink-0 transition-transform group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <span className="min-w-0">
              <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-600 dark:text-[#92908c]">
                Previous
              </span>
              <span className="block font-medium truncate">{prevProject.title}</span>
            </span>
          </Link>
        ) : (
          <span />
        )}

        {nextProject ? (
          <Link
            href={`/projects/${nextProject.slug}`}
            className="group inline-flex min-w-0 items-center gap-2 text-right text-sm text-slate-600 dark:text-[#a4a4a4] hover:text-slate-950 dark:hover:text-[#f2efe8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-4 focus-visible:ring-offset-slate-50 dark:focus-visible:ring-offset-[#131313] rounded-sm"
          >
            <span className="min-w-0">
              <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-600 dark:text-[#92908c]">
                Next
              </span>
              <span className="block font-medium truncate">{nextProject.title}</span>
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
