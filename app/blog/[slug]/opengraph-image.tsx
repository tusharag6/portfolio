import { OG_SIZE, renderDarkOgImage } from "@/lib/og";
import { getPublishedPostBySlug, getPublishedPosts } from "@/lib/blog";
import { formatPostDate } from "@/lib/date";

export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return getPublishedPosts().map((post) => ({ slug: post.slug }));
}

export default async function BlogPostOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);

  if (!post) {
    return renderDarkOgImage({
      eyebrow: "BLOG",
      title: "Engineering Notes",
      subtitle: "Notes on engineering, cryptography, and side projects.",
      metaLeft: "Tushar Agrawal",
      metaRight: "github.com/tusharag6",
    });
  }

  return renderDarkOgImage({
    eyebrow: "ARTICLE",
    title: post.title,
    subtitle: post.summary || "Notes on engineering and building.",
    tags: post.tags,
    metaLeft: `${formatPostDate(post.date)} · ${post.readingTime}`,
    metaRight: "Tushar Agrawal",
  });
}
