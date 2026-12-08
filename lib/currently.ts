export type BookStatus = "reading" | "read";

export type BookItem = {
  id: string;
  title: string;
  author: string;
  initials: string;
  series?: string;
  status: BookStatus;
  genre: string;
  year: number;
  quote?: string;
  cover: string;
  /** Optional photo of the printed book's physical spine (e.g. "/books/hero-of-ages-spine.jpg"). */
  spineImage?: string;
  spineTone: string;
  spineHeight: string;
};

export type TrackItem = {
  id: string;
  title: string;
  artist: string;
  release: string;
  duration: string;
  accent: string;
  spotifyUrl: string;
};

export const books: BookItem[] = [
  {
    id: "well-of-ascension",
    title: "The Well of Ascension",
    author: "Brandon Sanderson",
    initials: "BS",
    series: "Mistborn #2",
    status: "read",
    genre: "Epic Fantasy",
    year: 2007,
    quote:
      "I write these words in steel, for anything not set in metal cannot be trusted.",
    cover: "/books/well-of-ascension.jpg",
    spineTone:
      "bg-[#2c2520] border-[#594b40] text-[#ebd7ba] dark:bg-[#26201c] dark:border-[#5e4e41] dark:text-[#ebd7ba]",
    spineHeight: "h-40",
  },
  {
    id: "dark-matter",
    title: "Dark Matter",
    author: "Blake Crouch",
    initials: "BC",
    status: "read",
    genre: "Sci-Fi Thriller",
    year: 2016,
    quote:
      "We're more than the sum total of our choices, that all the paths we might have taken factor somehow into the math of our identity.",
    cover: "/books/dark-matter.jpg",
    spineTone:
      "bg-[#e64438] border-[#b73228] text-[#171211] dark:bg-[#c83a30] dark:border-[#e65c52] dark:text-[#16100f]",
    spineHeight: "h-36",
  },
  {
    id: "before-the-coffee-gets-cold",
    title: "Before the Coffee Gets Cold",
    author: "Toshikazu Kawaguchi",
    initials: "TK",
    status: "read",
    genre: "Magical Realism",
    year: 2015,
    quote: "And you must return before the coffee goes cold.",
    cover: "/books/before-the-coffee-gets-cold.jpg",
    spineTone:
      "bg-[#4f9196] border-[#397175] text-[#f9f6f0] dark:bg-[#2a5458] dark:border-[#4b8a8f] dark:text-[#eef6f6]",
    spineHeight: "h-34",
  },
  {
    id: "hero-of-ages",
    title: "The Hero of Ages",
    author: "Brandon Sanderson",
    initials: "BS",
    series: "Mistborn #3",
    status: "reading",
    genre: "Epic Fantasy",
    year: 2008,
    cover: "/books/hero-of-ages.jpg",
    spineTone:
      "bg-[#1e2736] border-[#38465e] text-[#e7d6ad] dark:bg-[#19212e] dark:border-[#3e4e69] dark:text-[#efd395]",
    spineHeight: "h-40",
  },
  {
    id: "empire-of-the-vampire",
    title: "Empire of the Vampire",
    author: "Jay Kristoff",
    initials: "JK",
    status: "reading",
    genre: "Dark Fantasy",
    year: 2021,
    cover: "/books/empire-of-the-vampire.jpg",
    spineTone:
      "bg-[#211316] border-[#5b242c] text-[#f2e8e8] dark:bg-[#1e1013] dark:border-[#6e2a34] dark:text-[#f5dede]",
    spineHeight: "h-44",
  },
];

export const tracks: TrackItem[] = [
  {
    id: "bin-tere",
    title: "Bin Tere",
    artist: "Vishal-Shekhar, Shafqat Amanat Ali, Sunidhi Chauhan",
    release: "I Hate Luv Storys · 2010",
    duration: "05:30",
    accent: "#efd395",
    spotifyUrl: "https://open.spotify.com/track/3bZPdEskcnMdepwCaDSJRl",
  },
  {
    id: "flower-in-a-hurricane",
    title: "Flower in a Hurricane",
    artist: "Justice, Tame Impala, SZA, King Gizzard & the Lizard Wizard",
    release: "Single · 2026",
    duration: "04:12",
    accent: "#7dd3fc",
    spotifyUrl: "https://open.spotify.com/track/4HCOHRCSQelz2GPX8iTamO",
  },
  {
    id: "ishq-jalakar-karvaan",
    title: "Ishq Jalakar - Karvaan",
    artist:
      "Shashwat Sachdev, Shahzad Ali, Subhadeep Das Chowdhury, Armaan Khan",
    release: "Dhurandhar OST · 2025",
    duration: "04:48",
    accent: "#fda4af",
    spotifyUrl:
      "https://open.spotify.com/search/Ishq%20Jalakar%20-%20Karvaan%20Shashwat%20Sachdev",
  },
  {
    id: "dilruba-dilnasheen",
    title: "Dilruba Dilnasheen",
    artist: "Rito Riba",
    release: "Dilfek · 2026",
    duration: "02:53",
    accent: "#a7f3d0",
    spotifyUrl: "https://open.spotify.com/track/3ZhV3K4tmdYofyLKPS5KqF",
  },
];
