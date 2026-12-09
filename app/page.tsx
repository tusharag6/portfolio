import Hero from "@/components/hero";
import Projects from "@/components/projects";
import TechStack from "@/components/tech-stack";
import Education from "@/components/education";
import Blogs from "@/components/blogs";
import Currently from "@/components/currently";
import { getPublishedPosts } from "@/lib/blog";

export default function Home() {
  const posts = getPublishedPosts();

  return (
    <main id="main-content" tabIndex={-1} className="outline-none">
      <Hero />
      <Projects />
      <TechStack />
      <Education />
      <Blogs posts={posts} />
      <Currently />
    </main>
  );
}
