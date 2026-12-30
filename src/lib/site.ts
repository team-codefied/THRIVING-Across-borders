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
    "The official website of Jess Banuelos Nair, global business leader and author of Thriving Across Borders, a leadership memoir about resilience, reinvention and building a life across cultures.",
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
  { platform: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/jessica-banuelos-vela-nair-1581b61" },
  { platform: "instagram", label: "Instagram", url: "https://www.instagram.com/jessnair/" },
  { platform: "facebook", label: "Facebook", url: "https://www.facebook.com/share/1AMB5tz6M4/" },
];

/** Where contact form enquiries and new newsletter sign-ups are delivered. */
export const contactEmail = "info@thrivingacross.com";

export const amazonUrl = "https://www.amazon.com/Thriving-Across-Borders-Jessica-Banuelos/dp/1969282649?th=1";

/** Confirmed retailer links. */
export const retailers: { label: string; url: string }[] = [{ label: "Buy on Amazon", url: amazonUrl }];

/**
 * Approved endorsements only, in the endorser's exact wording. Order requested by the client:
 * Kgomotso Lebele, Prativa Dhal, Alfons van den Heuvel. Set `pull: true` on Prativa Dhal's
 * to repeat it above the closing "Get the book" button. The section stays hidden while empty.
 */
export const endorsements: { quote: string; name: string; role: string; pull?: boolean }[] = [
  {
    quote:
      "Jess’s story is a powerful example of how a global life can broaden your perspective without diminishing your identity.",
    name: "Kgomotso Lebele",
    role: "Country Managing Director and Chairman, Accenture South Africa",
  },
  {
    quote:
      "To the outside world, Jess often seems like a swan gliding effortlessly across water, warm, jovial and smiling. This memoir offers a glimpse of the effort beneath that composure.",
    name: "Prativa Dhal",
    role: "Senior Strategic Leader, Volvo Group, India",
    pull: true,
  },
  {
    quote: "I have seen first-hand the energy, courage and humanity she brings to leadership. In Thriving Across Borders, she brings these same qualities to the page.",
    name: "Alfons van den Heuvel",
    role: "Head of ERP Migration for ABS & Finance, ASML, Netherlands",
  },
];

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
