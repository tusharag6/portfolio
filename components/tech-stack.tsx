"use client";
import React from "react";
import { Code2 } from "lucide-react";
import { motion } from "motion/react";
import {
  SECTION_REVEAL,
  STAGGER_CHIP,
  VIEWPORT_ONCE,
  makeStaggerContainer,
} from "@/lib/motion";

type TechCategory = "Languages" | "Frontend" | "Backend" | "Data & Tooling";

type TechItem = {
  name: string;
  category: TechCategory;
  icon: React.ReactNode;
};

const CATEGORY_ORDER: TechCategory[] = [
  "Languages",
  "Frontend",
  "Backend",
  "Data & Tooling",
];

const techStack: TechItem[] = [
  {
    name: "TypeScript",
    category: "Languages",
    icon: (
      <svg viewBox="0 0 32 32" className="w-9 h-9" aria-hidden="true">
        <rect width="32" height="32" rx="5" fill="#3178C6" />
        <text
          x="29"
          y="27"
          textAnchor="end"
          fill="#FFFFFF"
          fontSize="15.5"
          fontWeight="800"
          letterSpacing="-0.5"
          fontFamily="system-ui, -apple-system, sans-serif"
        >
          TS
        </text>
      </svg>
    ),
  },
  {
    name: "JavaScript",
    category: "Languages",
    icon: (
      <svg viewBox="0 0 32 32" className="w-9 h-9" aria-hidden="true">
        <rect width="32" height="32" rx="5" fill="#F7DF1E" />
        <text
          x="29"
          y="27"
          textAnchor="end"
          fill="#18181B"
          fontSize="15.5"
          fontWeight="800"
          letterSpacing="-0.5"
          fontFamily="system-ui, -apple-system, sans-serif"
        >
          JS
        </text>
      </svg>
    ),
  },
  {
    name: "React",
    category: "Frontend",
    icon: (
      <svg viewBox="0 0 32 32" className="w-9 h-9" aria-hidden="true">
        <circle cx="16" cy="16" r="2.6" fill="#06B6D4" />
        <ellipse
          cx="16"
          cy="16"
          rx="13"
          ry="5"
          fill="none"
          stroke="#06B6D4"
          strokeWidth="1.5"
        />
        <ellipse
          cx="16"
          cy="16"
          rx="13"
          ry="5"
          fill="none"
          stroke="#06B6D4"
          strokeWidth="1.5"
          transform="rotate(60 16 16)"
        />
        <ellipse
          cx="16"
          cy="16"
          rx="13"
          ry="5"
          fill="none"
          stroke="#06B6D4"
          strokeWidth="1.5"
          transform="rotate(120 16 16)"
        />
      </svg>
    ),
  },
  {
    name: "Next.js",
    category: "Frontend",
    icon: (
      <svg
        viewBox="0 0 180 180"
        className="w-9 h-9 text-slate-950 dark:text-[color:var(--ax-ink)]"
        aria-hidden="true"
      >
        <mask
          id="stack-nextjs-mask"
          style={{ maskType: "alpha" }}
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="180"
          height="180"
        >
          <circle cx="90" cy="90" r="90" fill="black" />
        </mask>
        <g mask="url(#stack-nextjs-mask)">
          <circle cx="90" cy="90" r="90" fill="currentColor" />
          <path
            d="M149.508 157.52L69.142 54H54v71.97h12.114V69.384l73.885 95.461a90.304 90.304 0 0 0 9.509-7.325z"
            fill="url(#stack-nextjs-paint0)"
          />
          <rect
            x="115"
            y="54"
            width="12"
            height="72"
            fill="url(#stack-nextjs-paint1)"
          />
        </g>
        <defs>
          <linearGradient
            id="stack-nextjs-paint0"
            x1="109"
            y1="116.5"
            x2="144.5"
            y2="160.5"
            gradientUnits="userSpaceOnUse"
          >
            <stop className="[stop-color:#f8fafc] dark:[stop-color:var(--ax-canvas)]" />
            <stop
              offset="1"
              className="[stop-color:#f8fafc] dark:[stop-color:var(--ax-canvas)]"
              stopOpacity="0"
            />
          </linearGradient>
          <linearGradient
            id="stack-nextjs-paint1"
            x1="121"
            y1="54"
            x2="120.799"
            y2="106.875"
            gradientUnits="userSpaceOnUse"
          >
            <stop className="[stop-color:#f8fafc] dark:[stop-color:var(--ax-canvas)]" />
            <stop
              offset="1"
              className="[stop-color:#f8fafc] dark:[stop-color:var(--ax-canvas)]"
              stopOpacity="0"
            />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    icon: (
      <svg viewBox="0 0 54 33" className="w-9 h-auto" aria-hidden="true">
        <path
          fill="#38BDF8"
          fillRule="evenodd"
          clipRule="evenodd"
          d="M27 0c-7.2 0-11.7 3.6-13.5 10.8 2.7-3.6 5.85-4.95 9.45-4.05 2.054.513 3.522 2.004 5.147 3.653C30.744 13.09 33.808 16.2 40.5 16.2c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C36.756 3.11 33.692 0 27 0zM13.5 16.2C6.3 16.2 1.8 19.8 0 27c2.7-3.6 5.85-4.95 9.45-4.05 2.054.514 3.522 2.004 5.147 3.653C17.244 29.29 20.308 32.4 27 32.4c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C23.256 19.31 20.192 16.2 13.5 16.2z"
        />
      </svg>
    ),
  },
  {
    name: "Node.js",
    category: "Backend",
    icon: (
      <svg viewBox="0 0 32 32" className="w-9 h-9" aria-hidden="true">
        <polygon
          points="16,2.5 27.7,9.25 27.7,22.75 16,29.5 4.3,22.75 4.3,9.25"
          fill="#5FA04E"
        />
        <path
          d="M11.5 21V11l9 10V11"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: "Express",
    category: "Backend",
    icon: (
      <svg
        viewBox="0 0 32 32"
        className="w-9 h-9 text-slate-900 dark:text-[color:var(--ax-ink)]"
        aria-hidden="true"
      >
        <circle
          cx="16"
          cy="16"
          r="14"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeOpacity="0.28"
        />
        <text
          x="16"
          y="21"
          textAnchor="middle"
          fill="currentColor"
          fontSize="16"
          fontWeight="300"
          letterSpacing="-1"
          fontFamily="system-ui, -apple-system, sans-serif"
        >
          ex
        </text>
      </svg>
    ),
  },
  {
    name: "Spring Boot",
    category: "Backend",
    icon: (
      <svg viewBox="0 0 32 32" className="w-9 h-9" aria-hidden="true">
        <polygon
          points="29.5,16 22.75,27.69 9.25,27.69 2.5,16 9.25,4.31 22.75,4.31"
          fill="#6DB33F"
        />
        <path
          d="M19.86 11.4A6 6 0 1 1 12.14 11.4"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <line
          x1="16"
          y1="7.8"
          x2="16"
          y2="14.8"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: "PostgreSQL",
    category: "Data & Tooling",
    icon: (
      <svg viewBox="0 0 32 32" className="w-9 h-9" aria-hidden="true">
        <path
          d="M10.5 8.5C7.2 6 4 7.8 4.4 13c.3 4.1 2.4 7.4 5.8 7.5"
          fill="#336791"
          stroke="#274E6E"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        <path
          d="M21.5 8.5C24.8 6 28 7.8 27.6 13c-.3 4.1-2.4 7.4-5.8 7.5"
          fill="#336791"
          stroke="#274E6E"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        <path
          d="M10 10.5C10 6.8 12.6 5 16 5s6 1.8 6 5.5c0 3-.9 5-1.8 6.8-.5 1-.7 2-.7 3.7v3.6c0 1.4.8 2.2 1.8 2.2.8 0 1.3-.5 1.4-1.2.1-.6.9-.6 1 0 .2 1.8-1 3.2-2.7 3.2-2.1 0-3.4-1.4-3.4-3.8v-3.5c0-1.1-.6-1.8-1.6-1.8s-1.6.7-1.6 1.8v2.7c0 .8-.6 1.3-1.4 1.3-.7 0-1.3-.5-1.3-1.3v-3.7c0-1.7-.2-2.7-.7-3.7C10.9 15.5 10 13.5 10 10.5z"
          fill="#336791"
        />
        <circle cx="13.2" cy="11.5" r="1.1" fill="#FFFFFF" />
        <circle cx="18.8" cy="11.5" r="1.1" fill="#FFFFFF" />
        <path
          d="M15.4 15.8c.4 1.3.6 3.2.6 5.2"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1"
          strokeLinecap="round"
          strokeOpacity="0.85"
        />
      </svg>
    ),
  },
  {
    name: "MongoDB",
    category: "Data & Tooling",
    icon: (
      <svg viewBox="0 0 32 32" className="w-9 h-9" aria-hidden="true">
        <path
          d="M16 3C12 8 9.5 13 9.5 17.8c0 4.3 2.5 7.5 6.5 9.2V3z"
          fill="#13AA52"
        />
        <path
          d="M16 3c4 5 6.5 10 6.5 14.8 0 4.3-2.5 7.5-6.5 9.2V3z"
          fill="#108842"
        />
        <rect x="15.35" y="26.5" width="1.3" height="3.5" rx="0.5" fill="#A6A39B" />
      </svg>
    ),
  },
  {
    name: "Docker",
    category: "Data & Tooling",
    icon: (
      <svg viewBox="0 0 32 32" className="w-9 h-9" aria-hidden="true">
        <g fill="#2496ED">
          <rect x="5" y="12.5" width="2.9" height="2.9" rx="0.4" />
          <rect x="8.5" y="12.5" width="2.9" height="2.9" rx="0.4" />
          <rect x="12" y="12.5" width="2.9" height="2.9" rx="0.4" />
          <rect x="15.5" y="12.5" width="2.9" height="2.9" rx="0.4" />
          <rect x="19" y="12.5" width="2.9" height="2.9" rx="0.4" />
          <rect x="8.5" y="9" width="2.9" height="2.9" rx="0.4" />
          <rect x="12" y="9" width="2.9" height="2.9" rx="0.4" />
          <rect x="15.5" y="9" width="2.9" height="2.9" rx="0.4" />
          <rect x="15.5" y="5.5" width="2.9" height="2.9" rx="0.4" />
          <path d="M2.5 16.8h20.2c.5 0 .9-.3 1.1-.8.4-1.1.3-2.5-.2-3.5-.3-.5.1-1 .6-.9 1.6.4 2.7 1.7 2.9 3.4 1.3-.3 2.7.1 3.5 1 .4.4.1 1.1-.5 1.1-1.1.1-2.2-.2-3.1-.8-1.4 4.8-5.7 8.2-11.4 8.2-7.1 0-12.5-3.8-13.1-9.7 0-.5.4-.8 1-.8z" />
        </g>
      </svg>
    ),
  },
  {
    name: "Git",
    category: "Data & Tooling",
    icon: (
      <svg viewBox="0 0 32 32" className="w-9 h-9" aria-hidden="true">
        <rect
          x="6.5"
          y="6.5"
          width="19"
          height="19"
          rx="2.5"
          transform="rotate(45 16 16)"
          fill="#F05032"
        />
        <path
          d="M11.8 7.3L16 11.5v10M16 11.5l5 5"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="16" cy="11.5" r="2.2" fill="#FFFFFF" />
        <circle cx="16" cy="21.5" r="2.2" fill="#FFFFFF" />
        <circle cx="21" cy="16.5" r="2.2" fill="#FFFFFF" />
      </svg>
    ),
  },
];

const gridVariants = makeStaggerContainer(0.03, 0.05);

export default function TechStack() {
  return (
    <section
      id="stack"
      className="pb-14 mb-14 scroll-mt-10"
    >
      <motion.div {...SECTION_REVEAL}>
        <div className="flex items-center gap-2.5 mb-10">
          <Code2
            className="w-5 h-5 text-slate-500 dark:text-[color:var(--ax-muted)]"
            aria-hidden="true"
          />
          <h2 className="font-semibold text-xl sm:text-2xl tracking-tight text-slate-950 dark:text-[color:var(--ax-ink)]">
            Technical stack
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10">
          {CATEGORY_ORDER.map((category) => {
            const items = techStack.filter((item) => item.category === category);
            return (
              <div key={category}>
                <h3 className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-[color:var(--ax-accent)] mb-4">
                  {category}
                </h3>
                <motion.ul
                  variants={gridVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                  className="grid grid-cols-4 gap-4"
                >
                  {items.map((item) => (
                    <motion.li
                      key={item.name}
                      variants={STAGGER_CHIP}
                      className="flex flex-col items-center gap-2 text-center"
                    >
                      <div className="flex h-10 w-10 items-center justify-center">
                        {item.icon}
                      </div>
                      <span className="text-xs text-slate-600 dark:text-[color:var(--ax-muted)]">
                        {item.name}
                      </span>
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
