"use client";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import Projects from "@/components/projects";
import Education from "@/components/education";
import Blogs from "@/components/blogs";
import Contact from "@/components/contact";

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

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <main>
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="max-w-2xl pt-4 pb-14 border-b border-slate-200/80 mb-14"
        >
          <div className="flex items-start justify-between gap-6">
            <div>
              <h1 className="font-semibold text-3xl sm:text-4xl tracking-tight text-slate-950">
                Hello, I’m Tushar.
              </h1>
              <p className="mt-2 text-slate-500 font-normal text-xl sm:text-2xl tracking-tight">
                Full-stack developer based in India.
              </p>
            </div>
            <Image
              src="/dp.jpg"
              width={80}
              height={80}
              priority
              alt="Portrait of Tushar Agrawal"
              className="rounded-2xl shrink-0 ring-1 ring-slate-200/80 shadow-xs object-cover"
            />
          </div>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed mt-6">
            I design and build web and mobile applications—from a real-time
            collaborative whiteboard and an accommodation booking app to a tool
            that controls who can decrypt a file using attribute-based policies.
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 mt-8">
            <Link
              href="https://drive.google.com/file/d/1LABiokBqAsYCwjSuvyg5-W7ETozxSHQj/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-slate-950 hover:bg-slate-800 font-mono text-xs font-medium rounded-full px-5 py-2.5 text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2"
            >
              View résumé
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>

            <a
              href="#contact"
              className="inline-flex items-center gap-1 font-mono text-xs font-medium text-slate-700 hover:text-slate-950 border border-slate-300 bg-white hover:bg-slate-100/70 rounded-full px-4 py-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2"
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
                  className="text-xs font-mono text-slate-500 hover:text-slate-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-4 rounded-sm"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </motion.section>

        <Projects />
        <Education />
        <Blogs />
        <Contact />
      </main>
    </MotionConfig>
  );
}
