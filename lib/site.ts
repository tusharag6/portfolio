export const SITE_EMAIL = "contact.tusharagrawal@gmail.com";
export const REPO_URL = "https://github.com/tusharag6/portfolio";

export type SocialId = "github" | "linkedin" | "x";

export const SOCIAL_ORDER: SocialId[] = ["github", "linkedin", "x"];

export type SocialLink = {
  id: SocialId;
  name: string;
  href: string;
  handle: string;
  label: string;
};

export const SOCIAL_LINKS: Record<SocialId, SocialLink> = {
  github: {
    id: "github",
    name: "GitHub",
    href: "https://github.com/tusharag6",
    handle: "@tusharag6",
    label: "Tushar Agrawal on GitHub",
  },
  linkedin: {
    id: "linkedin",
    name: "LinkedIn",
    href: "https://linkedin.com/in/tusharag6",
    handle: "in/tusharag6",
    label: "Tushar Agrawal on LinkedIn",
  },
  x: {
    id: "x",
    name: "X",
    href: "https://x.com/tusharag6",
    handle: "@tusharag6",
    label: "Tushar Agrawal on X",
  },
};
