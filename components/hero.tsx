"use client";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/tusharag6",
    label: "Tushar Agrawal on LinkedIn",
  },
  {
    name: "GitHub",
    href: "https://github.com/tusharag6",
    label: "Tushar Agrawal on GitHub",
  },
  {
    name: "X",
    href: "https://x.com/tusharag6",
    label: "Tushar Agrawal on X",
  },
];

export default function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="max-w-2xl pt-4 pb-14 border-b border-slate-200/80 dark:border-[#4b4a48]/55 mb-14"
    >
      <div className="flex items-start justify-between gap-6">
        <div>
          <h1 className="font-semibold text-3xl sm:text-4xl tracking-tight text-slate-950 dark:text-[#f2efe8]">
            Hello, I’m Tushar.
          </h1>
          <p className="mt-2 text-slate-500 dark:text-[#a4a4a4] font-normal text-xl sm:text-2xl tracking-tight">
            Software Engineer based in Bangalore, India.
          </p>
        </div>
        <Image
          src="/dp.jpg"
          width={80}
          height={80}
          priority
          alt="Portrait of Tushar Agrawal"
          className="rounded-2xl shrink-0 ring-1 ring-slate-200/80 dark:ring-[#4b4a48]/80 shadow-xs object-cover"
        />
      </div>

      <p className="text-slate-600 dark:text-[#a4a4a4] text-base sm:text-lg leading-relaxed mt-6">
        I design and build web and mobile applications—from a real-time
        collaborative whiteboard and an accommodation booking app to a tool that
        controls who can decrypt a file using attribute-based policies.
      </p>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 mt-8">
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 bg-slate-950 hover:bg-slate-800 dark:bg-[#efd395] dark:hover:bg-[#f5dfa9] font-mono text-xs font-medium rounded-full px-5 py-2.5 text-white dark:text-[#131313] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#131313]"
        >
          View résumé
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>

        <a
          href="#contact"
          className="inline-flex items-center gap-1 font-mono text-xs font-medium text-slate-700 hover:text-slate-950 dark:text-[#f2efe8] dark:hover:text-[#efd395] border border-slate-300 dark:border-[#4b4a48]/80 bg-white hover:bg-slate-100/70 dark:bg-[#1b1b1a] dark:hover:bg-[#262625] rounded-full px-4 py-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#131313]"
        >
          Get in touch
        </a>

        <div className="flex items-center gap-4 pl-1">
          {socialLinks.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              className="text-xs font-mono text-slate-500 hover:text-slate-950 dark:text-[#a4a4a4] dark:hover:text-[#efd395] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-4 dark:focus-visible:ring-offset-[#131313] rounded-sm"
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
