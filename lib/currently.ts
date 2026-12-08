export type BookStatus = "reading" | "read";

export type BookItem = {
  title: string;
  author: string;
  series?: string;
  status: BookStatus;
};

export type TrackItem = {
  title: string;
  artist: string;
};

export const books: BookItem[] = [
  {
    title: "The Hero of Ages",
    author: "Brandon Sanderson",
    series: "Mistborn #3",
    status: "reading",
  },
  {
    title: "Empire of the Vampire",
    author: "Jay Kristoff",
    status: "reading",
  },
  {
    title: "Dark Matter",
    author: "Blake Crouch",
    status: "read",
  },
  {
    title: "The Well of Ascension",
    author: "Brandon Sanderson",
    series: "Mistborn #2",
    status: "read",
  },
  {
    title: "Before the Coffee Gets Cold",
    author: "Toshikazu Kawaguchi",
    status: "read",
  },
];

export const tracks: TrackItem[] = [
  {
    title: "Bin Tere",
    artist: "Vishal-Shekhar, Shafqat Amanat Ali, Sunidhi Chauhan",
  },
  {
    title: "Flower in a Hurricane",
    artist: "Justice, Tame Impala, SZA, King Gizzard & the Lizard Wizard",
  },
  {
    title: "Ishq Jalakar - Karvaan",
    artist:
      "Shashwat Sachdev, Shahzad Ali, Subhadeep Das Chowdhury, Armaan Khan",
  },
];
