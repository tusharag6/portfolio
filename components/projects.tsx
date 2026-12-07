"use client";
import Link from "next/link";
import Image from "next/image";
import React from "react";
import { ArrowUpRight, Lock } from "lucide-react";
import { motion } from "motion/react";

type Project = {
  href?: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  privateRepo?: boolean;
  wip?: boolean;
  technologies: string[];
};

const featuredProject: Project = {
  title: "CP-ABE",
  href: "https://github.com/Atenamus/cp-abe",
  description:
    "Fine-grained file access control built on Ciphertext-Policy Attribute-Based Encryption. Instead of managing per-user keys, owners define attribute policies—such as department or clearance—so only matching credentials can decrypt a document.",
  image: "/cp-abe.png",
  imageAlt:
    "CP-ABE web interface showing attribute-based encryption controls and dashboard",
  technologies: ["React.js", "Spring Boot", "SQL", "Tailwind"],
};

const projects: Project[] = [
  {
    title: "Synapse",
    description:
      "Collaborative whiteboard for sketching, freehand drawing, and diagramming with live cursors, CRDT sync, and private boards.",
    image: "/synapse.svg",
    imageAlt:
      "Synapse collaborative whiteboard preview showing shapes, sticky note, freehand sketch, and live cursors",
    privateRepo: true,
    wip: true,
    technologies: ["Next.js", "Konva", "Yjs", "WebSockets", "PostgreSQL"],
  },
  {
    title: "Homestead",
    href: "https://github.com/tusharag6/homestead",
    description:
      "Cross-platform accommodation booking app with search filters and listing views, built with React Native and Express.",
    image: "/homestead.jpg",
    imageAlt: "Homestead mobile app listing view and search bar",
    technologies: ["React Native", "Express", "Tailwind"],
  },
  {
    title: "Stylefusion",
    href: "https://github.com/tusharag6/stylefusion",
    description:
      "Full-stack men’s fashion storefront with category browsing, search, and cart flows built on the MERN stack.",
    image: "/stylefusion.png",
    imageAlt: "Stylefusion men's fashion e-commerce storefront",
    technologies: ["MongoDB", "Express", "React.js", "Node.js"],
  },
];

function ProjectCardInner({ project }: { project: Project }) {
  const isInteractive = Boolean(project.href);

  return (
    <>
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 border-b border-slate-200/70">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 270px"
          className={`object-cover object-top ${
            isInteractive
              ? "transition-transform duration-300 group-hover:scale-[1.03]"
              : ""
          }`}
        />
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <h3 className="text-lg font-semibold tracking-tight text-slate-950 truncate">
              {project.title}
            </h3>
            {project.wip && (
              <span className="inline-flex items-center rounded-full bg-amber-50 px-2 py-0.5 font-mono text-[10px] font-medium text-amber-800 ring-1 ring-inset ring-amber-600/20 shrink-0">
                Active
              </span>
            )}
          </div>

          {project.href ? (
            <ArrowUpRight
              className="w-4 h-4 text-slate-400 shrink-0 transition-all duration-200 group-hover:text-slate-950 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          ) : project.privateRepo ? (
            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-500 shrink-0">
              <Lock className="w-3 h-3" aria-hidden="true" />
              Private
            </span>
          ) : null}
        </div>

        <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-slate-100">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="font-mono text-[11px] text-slate-600 bg-slate-100/80 px-2 py-0.5 rounded"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}

const Projects = () => {
  return (
    <section
      id="work"
      className="pb-14 border-b border-slate-200/80 mb-14 scroll-mt-10"
    >
      <div className="flex items-baseline justify-between mb-8">
        <h2 className="font-semibold text-2xl tracking-tight text-slate-950">
          Selected Work
        </h2>
        <span className="font-mono text-xs text-slate-500">01 — 04</span>
      </div>

      {/* Featured Project */}
      <motion.article
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        viewport={{ once: true, margin: "-40px" }}
        className="rounded-2xl border border-slate-200/90 bg-white overflow-hidden shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
      >
        <div className="bg-slate-100/75 border-b border-slate-200/80 pt-4 px-4 sm:pt-7 sm:px-8">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-t-xl border border-b-0 border-slate-200/90 bg-white shadow-sm">
            <Image
              src={featuredProject.image}
              alt={featuredProject.imageAlt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 832px"
              className="object-cover object-top"
            />
          </div>
        </div>

        <div className="p-6 sm:p-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
              Featured Project
            </p>
            <h3 className="text-2xl font-semibold tracking-tight text-slate-950 mt-1.5">
              {featuredProject.title}
            </h3>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              {featuredProject.description}
            </p>
            <div className="flex flex-wrap gap-1.5 mt-4">
              {featuredProject.technologies.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-[11px] text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {featuredProject.href && (
            <Link
              href={featuredProject.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 font-mono text-xs font-medium text-slate-900 hover:bg-slate-950 hover:text-white hover:border-slate-950 transition-colors shrink-0 self-start md:self-end focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2"
            >
              View source
              <ArrowUpRight
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          )}
        </div>
      </motion.article>

      {/* Remaining Projects */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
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
            {project.href ? (
              <Link
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col h-full rounded-xl border border-slate-200/90 bg-white overflow-hidden transition-all duration-200 hover:border-slate-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2"
              >
                <ProjectCardInner project={project} />
              </Link>
            ) : (
              <article className="flex flex-col h-full rounded-xl border border-slate-200/90 bg-white overflow-hidden">
                <ProjectCardInner project={project} />
              </article>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
