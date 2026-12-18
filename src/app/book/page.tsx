import Image from "next/image";
import Link from "next/link";
import { Arcs, JsonLd, Praise } from "@/components/Blocks";
import Book from "@/components/Book";
import { Reveal, Timeline } from "@/components/Motion";
import Newsletter from "@/components/Newsletter";
import { bookDescription, discoveries, parts } from "@/lib/content";
import { breadcrumbs, pageMeta, personId } from "@/lib/seo";
import { excerpt, retailers, site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Thriving Across Borders: the book",
  description:
    "A deeply personal leadership memoir about resilience, reinvention and building a life across cultures, from apartheid-era South Africa to an international career.",
  path: "/book",
});

const readers = [
  "Leaders navigating change, growth and transition",
  "Professionals building their careers at home or abroad",
  "Women seeking to integrate ambition, leadership and personal fulfilment",
  "Parents balancing competing priorities",
  "Expatriates creating a life away from home",
  "Readers of reflective memoirs about identity, resilience and growth",
];

export default function BookPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Book",
          "@id": `${site.url}/book#book`,
          name: site.book,
          url: `${site.url}/book`,
          image: `${site.url}/images/cover.jpg`,
          description: bookDescription[0],
          author: { "@type": "Person", "@id": personId, name: site.name },
          publisher: { "@type": "Organization", name: site.publisher },
          genre: ["Memoir", "Leadership"],
          inLanguage: "en",
        }}
      />
      <JsonLd data={breadcrumbs("The Book", "/book")} />

      <section className="relative overflow-hidden bg-charcoal text-paper">
        <Arcs className="absolute -left-32 top-6 w-[46rem] opacity-60" />
        <div className="shell relative grid items-center gap-14 py-16 lg:min-h-[max(38rem,calc(100svh-4.75rem))] lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:py-12">
          <div className="rise order-2 lg:order-1">
            <Book eager className="lg:max-w-[min(22rem,calc((100svh-10rem)*0.6))]" />
          </div>
          <div className="order-1 lg:order-2">
            <h1 className="display text-[clamp(2.8rem,8vw,6.5rem)]">
              <span className="mask text-coral">
                <span>Thriving</span>
              </span>
              <span className="mask">
                <span style={{ animationDelay: "0.12s" }}>Across</span>
              </span>
              <span className="mask">
                <span style={{ animationDelay: "0.24s" }}>Borders</span>
              </span>
            </h1>
            <p className="lead rise mt-8 max-w-lg text-paper/80" style={{ animationDelay: "0.5s" }}>
              A deeply personal leadership memoir about resilience, reinvention and building a life across cultures.
            </p>
            <a href="#buy" className="btn rise mt-9" style={{ animationDelay: "0.65s" }}>
              Get the book
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <Reveal>
            <h2 className="max-w-5xl text-[clamp(1.8rem,4vw,3.4rem)] font-bold leading-[1.12] tracking-tight">
              What does it take to build a successful life across countries, cultures and continents{" "}
              <span className="text-coral-deep">without losing sight of who you are?</span>
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-10 border-t border-charcoal/20 pt-10 md:grid-cols-2">
            {bookDescription.map((p, i) => (
              <Reveal key={i} delay={i * 0.12} className={i === 0 ? "md:col-span-2" : undefined}>
                <p className="lead text-slate">{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-ink text-paper">
        <div className="shell grid gap-14 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="display h-xl">
              Inside <span className="block text-coral">the journey</span>
            </h2>
            <p className="mt-6 max-w-sm text-grey">A story told in four parts.</p>
          </div>
          <Timeline items={parts.map((p) => ({ kicker: `Part ${p.no.toLowerCase()}`, title: p.title, text: p.text }))} />
        </div>
      </section>

      {excerpt.length > 0 && (
        <section className="section">
          <div className="shell max-w-3xl">
            <h2 className="display h-lg mb-10">Read an excerpt</h2>
            {excerpt.map((p, i) => (
              <p key={i} className="lead mb-6">
                {p}
              </p>
            ))}
          </div>
        </section>
      )}

      <section className="section">
        <div className="shell">
          <h2 className="display h-lg mb-12">What readers will discover</h2>
          <ul>
            {discoveries.map((d, i) => (
              <li key={d} className="row">
                <Reveal delay={i * 0.05} y={20}>
                  <p className="max-w-4xl py-6 text-[clamp(1.2rem,2.2vw,1.8rem)] leading-snug tracking-tight">{d}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-charcoal text-paper">
        <div className="shell">
          <h2 className="display h-lg">
            Who is this book <span className="text-coral">for?</span>
          </h2>
          <ul className="mt-12 grid border-l border-t border-paper/15 sm:grid-cols-2 lg:grid-cols-3">
            {readers.map((r) => (
              <li key={r} className="tile flex min-h-44 items-end border-b border-r border-paper/15 p-7">
                <p className="text-xl font-bold leading-snug tracking-tight">{r}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Praise heading="What others are saying" />

      <section id="buy" className="section bg-coral text-ink">
        <div className="shell grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_16rem]">
          <Reveal>
            <h2 className="display h-xl">Begin your journey</h2>
            <p className="lead mt-7 max-w-2xl">
              Discover <em>Thriving Across Borders</em> and explore the lessons, reflections and experiences within its
              pages.{" "}
              {retailers.length
                ? "Select your preferred retailer below."
                : "Retailer links will appear here soon. Leave your email and we will tell you where to buy it."}
            </p>
            {retailers.length ? (
              <div className="mt-9 flex flex-wrap gap-3">
                {retailers.map((r) => (
                  <a key={r.url} href={r.url} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
                    {r.label}
                  </a>
                ))}
              </div>
            ) : (
              <div className="mt-9">
                <Newsletter id="buy-list" />
                <Link href="/contact?type=book" className="link font-bold hover:!text-paper">
                  Ask about bulk or book club orders
                </Link>
              </div>
            )}
          </Reveal>
          <Reveal className="hidden lg:block" delay={0.15}>
            <Image
              src="/images/cover.jpg"
              alt=""
              width={1334}
              height={2000}
              sizes="256px"
              className="h-auto w-full rotate-6 shadow-2xl"
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
