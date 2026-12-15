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
export const socials: { platform: "facebook" | "instagram" | "linkedin"; label: string; url: string }[] = [
  { platform: "facebook", label: "Facebook", url: "https://www.facebook.com/share/1AMB5tz6M4/" },
  { platform: "instagram", label: "Instagram", url: "https://www.instagram.com/jessnair/" },
  { platform: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/jessica-banuelos-vela-nair-1581b61" },
];

/** Where contact form enquiries and new newsletter sign-ups are delivered. */
export const contactEmail = "info@thrivingacross.com";

/** Add confirmed retailer links, e.g. { label: "Buy on Amazon", url: "https://..." } */
export const retailers: { label: string; url: string }[] = [];

/** Approved endorsements only, in the endorser's exact wording. */
export const endorsements: { quote: string; name: string; role: string }[] = [];

/** Confirmed press coverage only. */
export const coverage: { title: string; outlet: string; url: string }[] = [];

/** Optional excerpt (one string per paragraph). The section stays hidden while empty. */
export const excerpt: string[] = [];

/** Legal details for the Privacy Policy. */
export const legal = {
  operator: "",
  privacyEmail: "",
  lastUpdated: "",
};
