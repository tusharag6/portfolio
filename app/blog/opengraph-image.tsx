import { OG_SIZE, renderDarkOgImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";

export default function BlogOpenGraphImage() {
  return renderDarkOgImage({
    eyebrow: "BLOG",
    title: "Engineering Notes & Write-ups",
    subtitle:
      "Full-stack engineering, cryptography implementations, and lessons from building.",
    metaLeft: "Tushar Agrawal",
    metaRight: "github.com/tusharag6",
  });
}
