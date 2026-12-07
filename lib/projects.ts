export type ProjectScreen = {
  src: string;
  alt: string;
  caption: string;
};

export type ResearchPaper = {
  title: string;
  authors: string;
  venue: string;
  url: string;
  role: string;
};

export type ProjectArticle = {
  title: string;
  summary: string;
  href: string;
  status: "planned" | "published";
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  context: string;
  overview: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  portraitImage?: boolean;
  screens?: ProjectScreen[];
  papers?: ResearchPaper[];
  article?: ProjectArticle;
  repoUrl?: string;
  secondaryRepoUrl?: string;
  secondaryRepoLabel?: string;
  privateRepo?: boolean;
  wip?: boolean;
  featured?: boolean;
  technologies: string[];
};

export const projects: Project[] = [
  {
    slug: "cp-abe",
    title: "CP-ABE",
    tagline: "Attribute-based file encryption and policy enforcement",
    description:
      "Fine-grained file access control built on Ciphertext-Policy Attribute-Based Encryption. Owners define attribute policies so only matching credentials can decrypt a document.",
    context:
      "In conventional encryption, sharing a file means encrypting it for specific people’s public keys or trusting a central server to enforce an access-control list before serving plaintext. Ciphertext-Policy Attribute-Based Encryption (CP-ABE) bakes the access rule—such as (department:engineering AND clearance:confidential) OR role:admin—directly into the ciphertext. Anyone can store the encrypted file, and only users whose cryptographic keys carry attributes satisfying the boolean policy can recover the data.",
    overview:
      "We implemented the core single-authority CP-ABE cryptosystem from the original Bethencourt–Sahai–Waters construction alongside an extension toward decentralized Multi-Authority ABE (Lewko–Waters) in Java 21 using the JPBC pairing library. Because pairing operations are too slow for arbitrary file sizes, the backend uses hybrid encryption: files are encrypted symmetrically with AES, and CP-ABE protects the AES key under the access-policy tree. A React and Tailwind dashboard wraps key generation, policy creation, file encryption, and decryption.",
    highlights: [
      "Implemented setup, keygen, encrypt, and decrypt in Spring Boot over Type-A bilinear pairing curves (JPBC), using Shamir-style polynomial secret sharing across policy-tree nodes and Lagrange interpolation during decryption.",
      "Built an infix-to-postfix boolean policy parser so compound AND/OR rules convert cleanly into evaluable access trees.",
      "Extended the service with Multi-Authority ABE primitives—global pairing parameters, per-authority public/secret keys, an attribute-to-authority mapping function T(attribute), and random-oracle hashing—alongside JWT auth and activity tracking.",
      "Personally built the /setup and /keygen APIs, the postfix policy conversion utility, and the landing, auth, and onboarding flows with teammates R Lalith and Asif Ali Khan.",
    ],
    papers: [
      {
        title: "Ciphertext-Policy Attribute-Based Encryption",
        authors: "John Bethencourt, Amit Sahai, Brent Waters",
        venue: "IEEE Symposium on Security & Privacy, 2007",
        url: "https://doi.org/10.1109/SP.2007.11",
        role: "Core single-authority CP-ABE setup, key generation, access-tree encryption, and pairing-based decryption.",
      },
      {
        title: "Decentralizing Attribute-Based Encryption",
        authors: "Allison Lewko, Brent Waters",
        venue: "EUROCRYPT, 2011",
        url: "https://eprint.iacr.org/2010/351",
        role: "Multi-authority extension with global parameters, independent authority keys, and random-oracle identity hashing.",
      },
    ],
    article: {
      title: "Implementing CP-ABE from Research Paper to Full-Stack App",
      summary:
        "Upcoming walkthrough covering bilinear pairings in JPBC, access-tree secret sharing, and hybrid AES encryption.",
      href: "/#blog",
      status: "planned",
    },
    image: "/cp-abe.png",
    imageAlt:
      "CP-ABE web interface showing attribute-based encryption controls and dashboard",
    repoUrl: "https://github.com/Atenamus/cp-abe",
    featured: true,
    technologies: [
      "React.js",
      "Spring Boot",
      "Java 21",
      "JPBC",
      "AES",
      "SQL",
      "Tailwind",
      "Docker",
    ],
  },
  {
    slug: "synapse",
    title: "Synapse",
    tagline: "Real-time collaborative whiteboard with CRDT sync",
    description:
      "Collaborative whiteboard for sketching, freehand drawing, and diagramming with live cursors, CRDT sync, and private boards.",
    context:
      "A collaborative canvas feels responsive only when local drawing happens at frame rate while concurrent edits from multiple people merge without clobbering each other—even across brief disconnects. Synapse explores building that local-first architecture from scratch without relying on a hosted whiteboard SDK.",
    overview:
      "Each board is backed by a Yjs CRDT document synced over authenticated WebSockets, paired with an HTML5 canvas built on Konva and Rough.js. Position updates are committed as single pairs so concurrent drags never interleave coordinates, while ephemeral presence channels broadcast named collaborator cursors separately from durable board history.",
    highlights: [
      "Canvas tools for hand-drawn-style rectangles, ellipses, diamonds, architecture blocks, sticky notes, standalone text, freehand pen strokes, and multi-selection (box select + Shift-click).",
      "Per-user undo and redo tracking so reverting a move or stroke leaves other collaborators’ concurrent edits untouched.",
      "Append-only binary Yjs update persistence in PostgreSQL via Drizzle ORM with client-generated submission IDs for idempotent reconnect recovery.",
      "Private boards, editor invite links, and session checks enforced by Better Auth on both HTTP endpoints and WebSocket rooms, verified with multi-context Playwright tests.",
    ],
    image: "/synapse.svg",
    imageAlt:
      "Synapse collaborative whiteboard preview showing shapes, sticky note, freehand sketch, and live cursors",
    privateRepo: true,
    wip: true,
    technologies: [
      "Next.js",
      "TypeScript",
      "Konva",
      "Rough.js",
      "Yjs",
      "WebSockets",
      "Drizzle ORM",
      "PostgreSQL",
      "Better Auth",
    ],
  },
  {
    slug: "homestead",
    title: "Homestead",
    tagline: "Cross-platform mobile accommodation booking app",
    description:
      "Cross-platform accommodation booking app with search filters and listing views, built with React Native and Express.",
    context:
      "Built to practice designing and wiring an end-to-end mobile booking journey—handling multi-screen navigation, date-range calculations, form validation, and live API state rather than static mock data.",
    overview:
      "Homestead pairs a React Native client with a separate Express REST API (homestead-api). Travelers move from onboarding and authentication into an explore feed, inspect property details, pick stay dates on a calendar, review itemized pricing, and manage their profile.",
    highlights: [
      "Full mobile flow across onboarding, email/Google sign-in, sign-up validation, explore feed, listing details, calendar date-range picker, booking confirmation, and profile management.",
      "Dedicated Node.js and Express backend (homestead-api) with database seeding, authentication, and listing/profile endpoints.",
      "Consistent component styling across screens using Tailwind utilities for React Native.",
    ],
    image: "/homestead.jpg",
    imageAlt: "Homestead mobile app listing view and search bar",
    portraitImage: true,
    screens: [
      {
        src: "/projects/homestead/onboarding.jpg",
        alt: "Homestead onboarding screen with Google and email login options",
        caption: "Onboarding",
      },
      {
        src: "/projects/homestead/signin.jpg",
        alt: "Homestead sign-in screen",
        caption: "Sign in",
      },
      {
        src: "/projects/homestead/signup.jpg",
        alt: "Homestead sign-up screen",
        caption: "Sign up",
      },
      {
        src: "/projects/homestead/listing.jpg",
        alt: "Homestead explore listings feed with search bar",
        caption: "Explore feed",
      },
      {
        src: "/projects/homestead/listing-details.jpg",
        alt: "Homestead listing detail screen with pricing and description",
        caption: "Listing details",
      },
      {
        src: "/projects/homestead/date-picker.jpg",
        alt: "Homestead calendar date-range selection screen",
        caption: "Date picker",
      },
      {
        src: "/projects/homestead/confirm-booking.jpg",
        alt: "Homestead booking confirmation and price breakdown screen",
        caption: "Confirm booking",
      },
      {
        src: "/projects/homestead/profile.jpg",
        alt: "Homestead user profile and settings screen",
        caption: "Profile",
      },
      {
        src: "/projects/homestead/edit-profile.jpg",
        alt: "Homestead edit profile screen",
        caption: "Edit profile",
      },
    ],
    repoUrl: "https://github.com/tusharag6/homestead",
    secondaryRepoUrl: "https://github.com/tusharag6/homestead-api",
    secondaryRepoLabel: "Backend API",
    technologies: ["React Native", "TypeScript", "Express", "Node.js", "Tailwind"],
  },
  {
    slug: "stylefusion",
    title: "Stylefusion",
    tagline: "Full-stack men’s fashion e-commerce storefront",
    description:
      "Full-stack men’s fashion storefront with category browsing, search, and cart flows built on the MERN stack.",
    context:
      "An end-to-end e-commerce build inspired by British menswear retailer Charles Tyrwhitt, created to cover multi-category storefront navigation, stateful cart totals, and authenticated order persistence.",
    overview:
      "Stylefusion connects a React storefront to a Node.js, Express, and MongoDB backend. Shoppers browse collections by garment category, filter shirts by size and color, configure product options, manage their shopping bag, and track past orders inside an authenticated account area.",
    highlights: [
      "Category navigation across Shirts, Polos, Suits, Trousers, Knitwear, Jackets, Shoes, and Accessories with search and sorting.",
      "Product detail view with size/quantity selection, multibuy discount tiers, and stateful bag updates.",
      "JWT-authenticated customer accounts with registration, login, order summary checkout, and persisted order history.",
    ],
    image: "/stylefusion.png",
    imageAlt: "Stylefusion men's fashion e-commerce storefront",
    screens: [
      {
        src: "/projects/stylefusion/1.png",
        alt: "Stylefusion home page hero banner",
        caption: "Home hero",
      },
      {
        src: "/projects/stylefusion/2.png",
        alt: "Stylefusion category strip and featured shirt collection",
        caption: "Collections",
      },
      {
        src: "/projects/stylefusion/6.png",
        alt: "Stylefusion men's shirts catalog with filters",
        caption: "Shirts catalog",
      },
      {
        src: "/projects/stylefusion/7.png",
        alt: "Stylefusion product detail page with size and quantity selectors",
        caption: "Product detail",
      },
      {
        src: "/projects/stylefusion/8.png",
        alt: "Stylefusion shopping bag and order summary",
        caption: "Shopping bag",
      },
      {
        src: "/projects/stylefusion/5.png",
        alt: "Stylefusion customer order history page",
        caption: "Order history",
      },
      {
        src: "/projects/stylefusion/9.png",
        alt: "Stylefusion account sign-in and registration page",
        caption: "Account auth",
      },
    ],
    repoUrl: "https://github.com/tusharag6/stylefusion",
    technologies: ["MongoDB", "Express", "React.js", "Node.js", "JWT"],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
