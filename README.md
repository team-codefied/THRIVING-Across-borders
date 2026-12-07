# Jess Banuelos Nair - Thriving Across Borders

Next.js 16, React 19, TypeScript, Tailwind CSS v4, Framer Motion, Lucide, Resend.

    npm install
    npm run dev      # http://localhost:3000
    npm run build

## Before launch
1. `src/lib/site.ts`: social URLs, retailer links, endorsements, press, excerpt, legal details.
   Anything left empty is not shown.
2. Copy `.env.example` to `.env.local` (or set the same variables on the host):
   site URL, Resend key, sender and recipient, Search Console token.
3. In Resend, verify the sending domain. Then test the contact form and mailing list.
4. Submit `https://<domain>/sitemap.xml` in Google Search Console.
5. Replace the files in `public/press/` with the original full-resolution photographs and cover.
6. Have the author approve all copy and the Privacy Policy.

## Font
Helvetica is a licensed font, so it is not bundled. Apple devices show real Helvetica; Windows and
Android fall back to Arial. For identical rendering everywhere, buy a Helvetica web licence and add
the files with `next/font/local`, then update `--font-sans` in `src/app/globals.css`.
