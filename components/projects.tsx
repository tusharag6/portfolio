"use client";
import Link from "next/link";
import Image from "next/image";
import React from "react";
import { ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import { motion } from "motion/react";
import { projects } from "@/lib/projects";

const Projects = () => {
  const featuredProject = projects[0];
  const remainingProjects = projects.slice(1);

  return (
    <section
      id="work"
      className="pb-14 border-b border-slate-200/80 dark:border-[#4b4a48]/55 mb-14 scroll-mt-10"
    >
      <div className="flex items-baseline justify-between mb-8">
        <h2 className="font-semibold text-2xl tracking-tight text-slate-950 dark:text-[#f2efe8]">
          Selected Work
        </h2>
        <span className="font-mono text-xs text-slate-500 dark:text-[#777674]">01 — 04</span>
      </div>

      {/* Featured Project */}
      <motion.article
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        viewport={{ once: true, margin: "-40px" }}
        className="rounded-2xl border border-slate-200/90 dark:border-[#4b4a48]/60 bg-white dark:bg-[#262625]/95 overflow-hidden shadow-[0_1px_2px_rgba(15,23,42,0.03)] dark:shadow-[inset_0_1px_0_rgba(239,211,149,0.09)] hover:border-slate-300 dark:hover:border-[#4b4a48] transition-colors"
      >
        <Link
          href={`/projects/${featuredProject.slug}`}
          className="block bg-slate-100/75 dark:bg-[#1b1b1a] border-b border-slate-200/80 dark:border-[#4b4a48]/55 pt-4 px-4 sm:pt-7 sm:px-8 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-inset"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-t-xl border border-b-0 border-slate-200/90 dark:border-[#4b4a48]/70 bg-white shadow-sm">
            <Image
              src={featuredProject.image}
              alt={featuredProject.imageAlt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 832px"
              className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
            />
          </div>
        </Link>

        <div className="p-6 sm:p-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-[#efd395]">
              Featured Project
            </p>
            <h3 className="text-2xl font-semibold tracking-tight text-slate-950 dark:text-[#f2efe8] mt-1.5">
              <Link
                href={`/projects/${featuredProject.slug}`}
                className="hover:text-slate-700 dark:hover:text-[#efd395] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-4 dark:focus-visible:ring-offset-[#262625] rounded-sm"
              >
                {featuredProject.title}
              </Link>
            </h3>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-[#a4a4a4] leading-relaxed">
              {featuredProject.description}
            </p>
            <div className="flex flex-wrap gap-1.5 mt-4">
              {featuredProject.technologies.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-[11px] text-slate-600 dark:text-[#c7c4bc] bg-slate-100 dark:bg-[#4b4a48]/35 dark:border dark:border-[#4b4a48]/60 px-2.5 py-1 rounded-md"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0 self-start md:self-end">
            <Link
              href={`/projects/${featuredProject.slug}`}
              className="group inline-flex items-center justify-center gap-1.5 rounded-full bg-slate-950 dark:bg-[#efd395] px-4 py-2 font-mono text-xs font-medium text-white dark:text-[#131313] hover:bg-slate-800 dark:hover:bg-[#f5dfa9] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#262625]"
            >
              Read more
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            {featuredProject.repoUrl && (
              <Link
                href={featuredProject.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-1.5 rounded-full border border-slate-300 dark:border-[#4b4a48]/80 bg-white dark:bg-[#1b1b1a] px-4 py-2 font-mono text-xs font-medium text-slate-900 dark:text-[#f2efe8] hover:bg-slate-100/70 dark:hover:bg-[#4b4a48]/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#262625]"
              >
                View source
                <ArrowUpRight
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            )}
          </div>
        </div>
      </motion.article>

      {/* Remaining Projects */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {remainingProjects.map((project, index) => (
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.3,
              delay: index * 0.05,
              ease: "easeOut",
            }}
            viewport={{ once: true, margin: "-30px" }}
            className="h-full"
          >
            <Link
              href={`/projects/${project.slug}`}
              className="group flex flex-col h-full rounded-xl border border-slate-200/90 dark:border-[#4b4a48]/60 bg-white dark:bg-[#262625]/95 dark:shadow-[inset_0_1px_0_rgba(239,211,149,0.08)] overflow-hidden transition-all duration-200 hover:border-slate-300 dark:hover:border-[#efd395]/45 hover:shadow-md dark:hover:shadow-[0_12px_32px_rgba(0,0,0,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#131313]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-[#1b1b1a] border-b border-slate-200/70 dark:border-[#4b4a48]/55">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 270px"
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <h3 className="text-lg font-semibold tracking-tight text-slate-950 dark:text-[#f2efe8] truncate">
                      {project.title}
                    </h3>
                    {project.wip && (
                      <span className="inline-flex items-center rounded-full bg-amber-50 dark:bg-[#efd395]/12 px-2 py-0.5 font-mono text-[10px] font-medium text-amber-800 dark:text-[#efd395] ring-1 ring-inset ring-amber-600/20 dark:ring-[#efd395]/35 shrink-0">
                        Active
                      </span>
                    )}
                    {project.privateRepo && (
                      <span
                        className="inline-flex items-center text-slate-400 dark:text-[#777674] shrink-0"
                        title="Private repository"
                      >
                        <Lock className="w-3 h-3" aria-hidden="true" />
                      </span>
                    )}
                  </div>

                  <ArrowRight
                    className="w-4 h-4 text-slate-400 dark:text-[#777674] shrink-0 transition-all duration-200 group-hover:text-slate-950 dark:group-hover:text-[#efd395] group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>

                <p className="mt-2 text-sm text-slate-600 dark:text-[#a4a4a4] leading-relaxed flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-slate-100 dark:border-[#4b4a48]/45">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] text-slate-600 dark:text-[#c7c4bc] bg-slate-100/80 dark:bg-[#4b4a48]/35 px-2 py-0.5 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
