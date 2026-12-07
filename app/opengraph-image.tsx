import { OG_SIZE, renderDarkOgImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderDarkOgImage({
    eyebrow: "PORTFOLIO",
    title: "Tushar Agrawal",
    subtitle:
      "Software Engineer at Capgemini · Building full-stack web & mobile apps",
    metaLeft: "Bangalore, India",
    metaRight: "github.com/tusharag6",
  });
}
