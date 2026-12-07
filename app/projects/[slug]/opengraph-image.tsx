import { OG_SIZE, renderDarkOgImage } from "@/lib/og";
import { getProjectBySlug, projects } from "@/lib/projects";

export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return renderDarkOgImage({
      eyebrow: "PROJECT",
      title: "Selected Work",
      subtitle: "Projects by Tushar Agrawal",
      metaLeft: "Bangalore, India",
      metaRight: "Tushar Agrawal",
    });
  }

  return renderDarkOgImage({
    eyebrow: project.featured
      ? "FEATURED PROJECT"
      : project.privateRepo
        ? "PROJECT · PRIVATE REPO"
        : "PROJECT",
    title: project.title,
    subtitle: project.tagline,
    tags: project.technologies,
    metaLeft: "Selected Work",
    metaRight: "Tushar Agrawal",
  });
}
