import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { MotionRoot } from "@/components/Motion";
import { JsonLd } from "@/components/Blocks";
import { site, socials } from "@/lib/site";
import { personId } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.book}`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.publisher,
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
};

export const viewport: Viewport = { themeColor: "#17171D" };

export default function RootLayout({ children }: { children: ReactNode }) {
  const sameAs = socials.map((s) => s.url).filter(Boolean);
  return (
    <html lang="en-GB" data-scroll-behavior="smooth" className="motion-safe:scroll-smooth">
      <body>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}[data-curtain]{display:none}`}</style>
        </noscript>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, inLanguage: "en-GB" },
              {
                "@type": "Person",
                "@id": personId,
                name: site.name,
                url: `${site.url}/about`,
                image: `${site.url}/images/portrait-black.jpg`,
                jobTitle: ["Technology executive", "Author", "Entrepreneur"],
                worksFor: { "@type": "Organization", name: "Accenture" },
                alumniOf: { "@type": "CollegeOrUniversity", name: "Durban University of Technology" },
                ...(sameAs.length && { sameAs }),
              },
            ],
          }}
        />
        <MotionRoot>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </MotionRoot>
      </body>
    </html>
  );
}
