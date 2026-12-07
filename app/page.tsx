import MotionProvider from "@/components/motion-provider";
import Hero from "@/components/hero";
import Projects from "@/components/projects";
import Education from "@/components/education";
import Blogs from "@/components/blogs";
import Contact from "@/components/contact";
import { getPublishedPosts } from "@/lib/blog";

export default function Home() {
  const posts = getPublishedPosts();

  return (
    <MotionProvider>
      <main>
        <Hero />
        <Projects />
        <Education />
        <Blogs posts={posts} />
        <Contact />
      </main>
    </MotionProvider>
  );
}
