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
      "In standard encryption, sharing a file means encrypting it for specific recipients or relying on a server to check an access list before serving it. With Ciphertext-Policy Attribute-Based Encryption (CP-ABE), the access rule, such as (department:engineering AND clearance:confidential) OR role:admin, is stored inside the ciphertext itself. Anyone can host the encrypted file, and only users whose attribute keys satisfy that rule can decrypt it.",
    overview:
      "I built the single-authority CP-ABE scheme from the Bethencourt-Sahai-Waters paper alongside a decentralized Multi-Authority ABE mode based on Lewko-Waters, written in Java 21 with the JPBC pairing library. Pairing math is too slow for large files, so the backend encrypts files with AES first and only encrypts the AES key under the CP-ABE policy tree. A React and Tailwind web app handles key generation, policy editing, encryption, and decryption.",
    highlights: [
      "Implemented setup, keygen, encrypt, and decrypt in Spring Boot over Type-A bilinear pairing curves (JPBC), using Shamir-style polynomial secret sharing across policy-tree nodes and Lagrange interpolation during decryption.",
      "Built an infix-to-postfix boolean policy parser to convert compound AND/OR rules into access trees.",
      "Added Multi-Authority ABE support with global pairing parameters, per-authority keys, an attribute-to-authority mapping T(attribute), and random-oracle hashing, plus JWT auth and activity logs.",
      "I built the /setup and /keygen APIs, the postfix policy converter, and the landing, auth, and onboarding pages with teammates R Lalith and Asif Ali Khan.",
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
      "A shared canvas needs local drawing to stay instant while concurrent edits from multiple users merge without conflicts, even across brief disconnects. I built Synapse from scratch instead of wrapping a hosted whiteboard SDK.",
    overview:
      "Each board syncs a Yjs CRDT document over authenticated WebSockets and renders on an HTML5 canvas using Konva and Rough.js. Clients commit each node's (x, y) position as a single pair so concurrent drags never mix coordinates, and presence channels broadcast live named cursors separately from saved board history.",
    highlights: [
      "Canvas tools for rough-drawn rectangles, ellipses, diamonds, architecture blocks, sticky notes, standalone text, freehand pen strokes, and multi-selection with box select or Shift-click.",
      "Per-user undo and redo tracking so reverting a move or stroke leaves other collaborators' concurrent edits untouched.",
      "Append-only binary Yjs update persistence in PostgreSQL via Drizzle ORM with client-generated submission IDs for idempotent reconnect recovery.",
      "Private boards, editor invite links, and Better Auth session checks across HTTP routes and WebSocket rooms, verified with multi-context Playwright tests.",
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
      "I built Homestead to practice a full mobile booking flow, handling multi-screen navigation, date-range math, form validation, and live API state instead of static mock data.",
    overview:
      "Homestead pairs a React Native app with a separate Express REST API in homestead-api. Users sign in, browse the explore feed, inspect property details, pick stay dates on a calendar, review itemized pricing, and update their profile.",
    highlights: [
      "Full mobile flow across onboarding, email/Google sign-in, sign-up validation, explore feed, listing details, calendar date-range picker, booking confirmation, and profile management.",
      "Dedicated Node.js and Express backend (homestead-api) with database seeding, authentication, and listing/profile endpoints.",
      "Shared styling across screens using Tailwind utilities for React Native.",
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
    tagline: "Full-stack men's fashion e-commerce storefront",
    description:
      "Full-stack men's fashion storefront with category browsing, search, and cart flows built on the MERN stack.",
    context:
      "A full-stack storefront modeled after menswear retailer Charles Tyrwhitt, built to practice multi-category browsing, stateful cart totals, and authenticated order history.",
    overview:
      "Stylefusion connects a React storefront to an Express and MongoDB backend. Users browse garment categories, filter shirts by size and color, pick sizes and quantities, update their bag, and view past orders in their account.",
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
