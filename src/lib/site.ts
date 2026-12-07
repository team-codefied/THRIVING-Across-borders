/**
 * Everything the client still has to supply lives here.
 * Empty values are never rendered, so the live site shows no dummy links.
 */

const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "Jess Banuelos Nair",
  book: "Thriving Across Borders",
  publisher: "Authors Crew",
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ?? (vercel ? `https://${vercel}` : "http://localhost:3000")
  ).replace(/\/$/, ""),
  description:
    "The official website of Jess Banuelos Nair, international business leader and author of Thriving Across Borders, a leadership memoir about resilience, reinvention and building a life across cultures.",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/book", label: "The Book" },
  { href: "/about", label: "About" },
  { href: "/media", label: "Media & Press" },
  { href: "/contact", label: "Contact" },
] as const;

/** Add the official profile URLs when supplied. */
export const socials: { platform: "linkedin" | "instagram" | "facebook"; label: string; url: string }[] = [
  { platform: "linkedin", label: "LinkedIn", url: "" },
  { platform: "instagram", label: "Instagram", url: "" },
  { platform: "facebook", label: "Facebook", url: "" },
];

/** Add confirmed retailer links, e.g. { label: "Buy on Amazon", url: "https://..." } */
export const retailers: { label: string; url: string }[] = [];

/** Approved endorsements only, in the endorser's exact wording. */
export const endorsements: { quote: string; name: string; role: string }[] = [];

/** Confirmed press coverage and releases only. */
export const coverage: { title: string; outlet: string; url: string }[] = [];
export const pressReleases: { title: string; date: string; url: string }[] = [];

/** Optional excerpt (one string per paragraph). The section stays hidden while empty. */
export const excerpt: string[] = [];

/** Legal details for the Privacy Policy. */
export const legal = {
  operator: "",
  privacyEmail: "",
  lastUpdated: "",
};
