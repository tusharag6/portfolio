"use client";
import Link from "next/link";
import Image from "next/image";
import React, { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Home,
  LayoutGrid,
  Lock,
  Menu,
  PenTool,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import { motion } from "motion/react";
import {
  EASE_FLUID,
  EASE_SMOOTH,
  SECTION_REVEAL,
  SPRING_PILL,
  VIEWPORT_ONCE,
} from "@/lib/motion";
import { projects, type Project } from "@/lib/projects";

type ViewMode = "list" | "grid";

// Retain the chosen view when the visitor returns from a case study.
let lastProjectView: ViewMode = "grid";

type ProjectVisualMeta = {
  icon: React.ComponentType<{ className?: string }>;
  badgeClass: string;
  rightCue: string;
  secondaryCard:
    | { kind: "image"; src: string }
    | { kind: "note"; heading: string; lines: string[] };
  metaLines: [string, string];
};

const PROJECT_VISUALS: Record<string, ProjectVisualMeta> = {
  "cp-abe": {
    icon: ShieldCheck,
    badgeClass:
      "bg-sky-50 border-sky-200/80 text-sky-700 dark:bg-sky-950/50 dark:border-sky-400/25 dark:text-sky-300",
    rightCue: "Spring · React",
    secondaryCard: {
      kind: "note",
      heading: "Papers",
      lines: ["BSW '07", "Lewko-Waters"],
    },
    metaLines: ["Featured", "Open Source"],
  },
  synapse: {
    icon: PenTool,
    badgeClass:
      "bg-violet-50 border-violet-200/80 text-violet-700 dark:bg-violet-950/50 dark:border-violet-400/25 dark:text-violet-300",
    rightCue: "Yjs · Next.js",
    secondaryCard: {
      kind: "note",
      heading: "Realtime",
      lines: ["Yjs CRDT", "WebSockets"],
    },
    metaLines: ["Active", "Private Repo"],
  },
  homestead: {
    icon: Home,
    badgeClass:
      "bg-amber-50 border-amber-200/80 text-amber-700 dark:bg-[#efd395]/10 dark:border-[#efd395]/30 dark:text-[#efd395]",
    rightCue: "React Native",
    secondaryCard: {
      kind: "image",
      src: "/projects/homestead/date-picker.jpg",
    },
    metaLines: ["Mobile + API", "9 Screens"],
  },
  stylefusion: {
    icon: ShoppingBag,
    badgeClass:
      "bg-emerald-50 border-emerald-200/80 text-emerald-700 dark:bg-emerald-950/50 dark:border-emerald-400/25 dark:text-emerald-300",
    rightCue: "MERN Stack",
    secondaryCard: {
      kind: "image",
      src: "/projects/stylefusion/6.png",
    },
    metaLines: ["Storefront", "7 Screens"],
  },
};

const DEFAULT_VISUAL: ProjectVisualMeta = {
  icon: LayoutGrid,
  badgeClass:
    "bg-slate-100 border-slate-200 text-slate-700 dark:bg-[#262625] dark:border-[#4b4a48]/60 dark:text-[#efd395]",
  rightCue: "Project",
  secondaryCard: {
    kind: "note",
    heading: "Overview",
    lines: ["Case Study"],
  },
  metaLines: ["Project", "Details"],
};

const FAN_CARD_CLASS =
  "relative w-[106px] h-[78px] rounded-xl border border-slate-200/90 dark:border-[#4b4a48]/80 bg-white dark:bg-[#1b1b1a] shadow-md dark:shadow-[0_8px_20px_rgba(0,0,0,0.45)] overflow-hidden shrink-0";

/** Decorative 4-card fanned preview tray revealed at the bottom edge of a hovered row. */
function ProjectHoverFan({
  project,
  visual,
  active,
}: {
  project: Project;
  visual: ProjectVisualMeta;
  active: boolean;
}) {
  const stackLines = project.technologies.slice(0, 3);
  const fanTransition = { duration: 0.42, ease: EASE_SMOOTH };

  const cards: Array<{
    key: string;
    yActive: number;
    rotateActive: number;
    rotateIdle: number;
    extraClass?: string;
    content: React.ReactNode;
  }> = [
    {
      key: "primary",
      yActive: 6,
      rotateActive: -6,
      rotateIdle: -2,
      content: (
        <Image
          src={project.image}
          alt=""
          fill
          sizes="106px"
          className="object-cover object-top"
        />
      ),
    },
    {
      key: "secondary",
      yActive: 1,
      rotateActive: -2,
      rotateIdle: 0,
      extraClass: "-ml-3",
      content:
        visual.secondaryCard.kind === "image" ? (
          <Image
            src={visual.secondaryCard.src}
            alt=""
            fill
            sizes="106px"
            className="object-cover object-top"
          />
        ) : (
          <div className="p-2.5 flex flex-col gap-1">
            <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-[#efd395]">
              {visual.secondaryCard.heading}
            </span>
            {visual.secondaryCard.lines.map((line) => (
              <span
                key={line}
                className="text-[11px] font-medium text-slate-800 dark:text-[#f2efe8] leading-tight truncate"
              >
                {line}
              </span>
            ))}
          </div>
        ),
    },
    {
      key: "stack",
      yActive: 2,
      rotateActive: 2,
      rotateIdle: 0,
      extraClass: "-ml-3 p-2.5 flex flex-col gap-1",
      content: stackLines.map((tech, idx) => (
        <span
          key={tech}
          className={
            idx === 0
              ? "text-[11px] font-medium text-slate-900 dark:text-[#f2efe8] leading-tight truncate"
              : "font-mono text-[10px] text-slate-500 dark:text-[#a4a4a4] leading-tight truncate"
          }
        >
          {tech}
        </span>
      )),
    },
    {
      key: "meta",
      yActive: 8,
      rotateActive: 6,
      rotateIdle: 2,
      extraClass: "-ml-3 p-2.5 flex flex-col gap-1",
      content: (
        <>
          <span className="text-[11px] font-medium text-slate-900 dark:text-[#efd395] leading-tight truncate">
            {visual.metaLines[0]}
          </span>
          <span className="font-mono text-[10px] text-slate-500 dark:text-[#a4a4a4] leading-tight truncate">
            {visual.metaLines[1]}
          </span>
        </>
      ),
    },
  ];

  return (
    <motion.div
      aria-hidden="true"
      initial={false}
      animate={{
        height: active ? 84 : 0,
        opacity: active ? 1 : 0,
      }}
      transition={{
        height: { duration: 0.4, ease: EASE_SMOOTH },
        opacity: { duration: 0.28, ease: "easeOut" },
      }}
      className="hidden sm:block overflow-hidden pointer-events-none"
    >
      <div className="pt-1 h-[84px] flex items-end justify-center [mask-image:linear-gradient(to_bottom,black_62%,transparent_100%)]">
        <div className="flex items-end justify-center">
          {cards.map((card) => (
            <motion.div
              key={card.key}
              initial={false}
              animate={{
                y: active ? card.yActive : 20,
                scale: active ? 1 : 0.94,
                rotate: active ? card.rotateActive : card.rotateIdle,
              }}
              transition={fanTransition}
              className={`${FAN_CARD_CLASS} ${card.extraClass ?? ""}`}
            >
              {card.content}
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/** Compact project list row with shared sliding highlight surface and hover preview fan. */
function ProjectListRow({
  project,
  index,
  active,
  onActivate,
  onClear,
}: {
  project: Project;
  index: number;
  active: boolean;
  onActivate: (slug: string) => void;
  onClear: () => void;
}) {
  const visual = PROJECT_VISUALS[project.slug] ?? DEFAULT_VISUAL;
  const Icon = visual.icon;

  return (
    <motion.li
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.36, delay: index * 0.04, ease: EASE_FLUID }}
      viewport={VIEWPORT_ONCE}
    >
      <Link
        href={`/projects/${project.slug}`}
        onPointerEnter={(e) => {
          if (e.pointerType !== "touch") onActivate(project.slug);
        }}
        onFocus={(e) => {
          if (e.currentTarget.matches(":focus-visible")) {
            onActivate(project.slug);
          }
        }}
        onBlur={(e) => {
          const list = e.currentTarget.closest("ul");
          if (!list?.contains(e.relatedTarget as Node)) {
            onClear();
          }
        }}
        className={`group block -mx-3 sm:-mx-4 px-3 sm:px-4 rounded-2xl border transition-[background-color,border-color,box-shadow] duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#131313] ${
          active
            ? "border-slate-200/90 dark:border-[#4b4a48]/60 bg-white dark:bg-[#262625]/95 shadow-xs dark:shadow-[0_12px_32px_rgba(0,0,0,0.45)]"
            : "border-transparent bg-transparent shadow-none"
        }`}
      >
        <div>
          <div className="py-3.5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
              <div
                className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 shadow-2xs transition-transform duration-300 ease-out ${
                  active ? "scale-[1.03]" : ""
                } ${visual.badgeClass}`}
              >
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="text-base sm:text-[17px] font-semibold tracking-tight text-slate-950 dark:text-[#f2efe8] truncate">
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

                <p className="mt-0.5 text-sm text-slate-600 dark:text-[#a4a4a4] truncate">
                  {project.tagline}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <span className="hidden sm:inline font-mono text-xs text-slate-500 dark:text-[#777674]">
                {visual.rightCue}
              </span>
              <ArrowRight
                className={`w-4 h-4 transition-all duration-300 ease-out ${
                  active
                    ? "text-slate-950 dark:text-[#efd395] translate-x-0.5 opacity-100"
                    : "text-slate-400 dark:text-[#777674] sm:opacity-0 sm:-translate-x-1"
                }`}
                aria-hidden="true"
              />
            </div>
          </div>

          <ProjectHoverFan project={project} visual={visual} active={active} />
        </div>
      </Link>
    </motion.li>
  );
}

/** Expanded showcase cards view for visitors who prefer full-bleed previews. */
function ProjectGridView() {
  const featuredProject = projects[0];
  const remainingProjects = projects.slice(1);

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE_FLUID }}
        viewport={VIEWPORT_ONCE}
        className="rounded-2xl border border-slate-200/90 dark:border-[#4b4a48]/60 bg-white dark:bg-[#262625]/95 overflow-hidden shadow-[0_1px_2px_rgba(15,23,42,0.03)] dark:shadow-[inset_0_1px_0_rgba(239,211,149,0.09)] hover:border-slate-300 dark:hover:border-[#4b4a48] transition-colors"
      >
        <Link
          href={`/projects/${featuredProject.slug}`}
          className="block bg-slate-100/75 dark:bg-[#1b1b1a] border-b border-slate-200/80 dark:border-[#4b4a48]/55 pt-4 px-4 sm:pt-7 sm:px-8 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-inset"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-t-xl border border-b-0 border-slate-200/90 dark:border-[#4b4a48]/70 bg-white dark:bg-[#1b1b1a] shadow-sm">
            <Image
              src={featuredProject.image}
              alt={featuredProject.imageAlt}
              fill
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
              {featuredProject.technologies.length > 4 && (
                <span className="self-center font-mono text-[11px] text-slate-600 dark:text-[#c7c4bc]">
                  +{featuredProject.technologies.length - 4}<span className="sr-only"> more technologies</span>
                </span>
              )}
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {remainingProjects.map((project, index) => (
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.36,
              delay: index * 0.05,
              ease: EASE_FLUID,
            }}
            viewport={VIEWPORT_ONCE}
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
                  className={project.portraitImage || project.image.endsWith(".svg") ? "object-contain" : "object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"}
                />
              </div>

              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <h3 className="text-lg font-semibold tracking-tight text-slate-950 dark:text-[#f2efe8] truncate">
                      {project.title}
                    </h3>
                    {project.wip && (
                      <span className="inline-flex items-center rounded-full bg-amber-50 dark:bg-[#efd395]/12 px-2 py-0.5 font-mono text-[11px] font-medium text-amber-800 dark:text-[#efd395] ring-1 ring-inset ring-amber-600/20 dark:ring-[#efd395]/35 shrink-0">
                        Active
                      </span>
                    )}
                    {project.privateRepo && (
                      <span
                        className="inline-flex items-center text-slate-600 dark:text-[#92908c] shrink-0"
                        title="Private repository"
                      >
                        <span className="text-[11px]">Private<span className="sr-only"> repository</span></span>
                      <Lock className="w-3 h-3" aria-hidden="true" />
                      </span>
                    )}
                  </div>

                  <ArrowRight
                    className="w-4 h-4 text-slate-600 dark:text-[#92908c] shrink-0 transition-all duration-200 group-hover:text-slate-950 dark:group-hover:text-[#efd395] group-hover:translate-x-0.5"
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
                  {project.technologies.length > 4 && (
                    <span className="self-center font-mono text-[11px] text-slate-600 dark:text-[#c7c4bc]">
                      +{project.technologies.length - 4}<span className="sr-only"> more technologies</span>
                    </span>
                  )}
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </>
  );
}

/** Home Projects section with card grid default and List/Grid toggle. */
const Projects = () => {
  const [viewMode, setViewMode] = useState<ViewMode>(lastProjectView);
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  return (
    <section
      id="projects"
      className="pb-14 mb-14 scroll-mt-10"
    >
      <motion.div
        {...SECTION_REVEAL}
        className="flex items-center justify-between gap-4 mb-7"
      >
        <div className="flex items-baseline gap-3">
          <h2 className="font-semibold text-2xl tracking-tight text-slate-950 dark:text-[#f2efe8]">
            Projects
          </h2>
          <span className="font-mono text-xs text-slate-500 dark:text-[#777674]">
            01 - 04
          </span>
        </div>

        <div
          role="group"
          aria-label="Project view mode"
          className="inline-flex items-center gap-0.5 rounded-lg border border-slate-200/90 dark:border-[#4b4a48]/60 bg-white dark:bg-[#1b1b1a] p-0.5"
        >
          <button
            type="button"
            onClick={() => {
              setActiveSlug(null);
              lastProjectView = "list";
              setViewMode("list");
            }}
            aria-label="Compact list view"
            aria-pressed={viewMode === "list"}
            title="List view"
            className={`relative inline-flex items-center justify-center rounded-md p-1.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] ${
              viewMode === "list"
                ? "text-slate-950 dark:text-[#efd395]"
                : "text-slate-400 hover:text-slate-700 dark:text-[#777674] dark:hover:text-[#f2efe8]"
            }`}
          >
            {viewMode === "list" && (
              <motion.span
                layoutId="projects-view-pill"
                transition={SPRING_PILL}
                aria-hidden="true"
                className="absolute inset-0 rounded-md bg-slate-100 dark:bg-[#262625]"
              />
            )}
            <Menu className="relative z-10 w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveSlug(null);
              lastProjectView = "grid";
              setViewMode("grid");
            }}
            aria-label="Card grid view"
            aria-pressed={viewMode === "grid"}
            title="Grid view"
            className={`relative inline-flex items-center justify-center rounded-md p-1.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] ${
              viewMode === "grid"
                ? "text-slate-950 dark:text-[#efd395]"
                : "text-slate-400 hover:text-slate-700 dark:text-[#777674] dark:hover:text-[#f2efe8]"
            }`}
          >
            {viewMode === "grid" && (
              <motion.span
                layoutId="projects-view-pill"
                transition={SPRING_PILL}
                aria-hidden="true"
                className="absolute inset-0 rounded-md bg-slate-100 dark:bg-[#262625]"
              />
            )}
            <LayoutGrid className="relative z-10 w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </motion.div>

      {viewMode === "list" ? (
        <ul
          onPointerLeave={() => setActiveSlug(null)}
          className="relative"
        >
          {projects.map((project, index) => (
            <ProjectListRow
              key={project.slug}
              project={project}
              index={index}
              active={activeSlug === project.slug}
              onActivate={setActiveSlug}
              onClear={() => setActiveSlug(null)}
            />
          ))}
        </ul>
      ) : (
        <ProjectGridView />
      )}
    </section>
  );
};

export default Projects;
