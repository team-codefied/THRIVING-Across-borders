import Image from "next/image";
import Link from "next/link";
import { Arcs, Figure, Praise } from "@/components/Blocks";
import Book from "@/components/Book";
import WorldRoute from "@/components/WorldRoute";
import { Parallax, Reveal, Wipe } from "@/components/Motion";
import { pageMeta } from "@/lib/seo";
import { endorsements, site } from "@/lib/site";

export const metadata = pageMeta({
  title: `${site.name} | Author of ${site.book}`,
  description:
    "Discover Thriving Across Borders, the leadership memoir by Jess Banuelos Nair: a life shaped by movement, reinvention and resilience, from South Africa to the world.",
  path: "/",
});

const headline = [
  ["Beyond", "borders."],
  ["Beyond", "expectations."],
  ["Beyond", "limits."],
];

const themes = ["Resilience & Reinvention", "Leadership Across Cultures", "Motherhood & Meaning", "Purpose & Personal Growth"];

const ideas = [
  {
    title: "Strength & resilience",
    text: "Recognising the strengths that help us move through uncertainty, change and personal barriers, and why naming them is an investment that pays back.",
  },
  {
    title: "Leadership across cultures",
    text: "Learning to listen, adapt and lead with awareness in different cultural and professional environments.",
  },
  {
    title: "The Architecture of Life",
    text: "A reflection on how career, family, relationships and purpose form part of a larger whole. We are not defined by a single role, but by how we bring those roles together.",
  },
  {
    title: "Human leadership in an AI world",
    text: "Considering why judgement, empathy and experience remain essential as technology changes the world of work.",
  },
];

const route = ["South Africa", "United States", "Great Britain", "New Zealand", "Spain", "The Nordics"];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-charcoal text-paper">
        <div className="shell relative grid lg:min-h-[max(38rem,calc(100svh-4.75rem))] lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]">
          <div className="relative z-10 flex flex-col justify-center pt-14 pb-10 lg:py-16">
            <h1 className="display text-[10.4vw] sm:text-[clamp(2.6rem,7vw,3.9rem)] lg:text-[clamp(2.9rem,4.9vw,4.5rem)] min-[1400px]:text-[4.9rem]">
              {headline.map(([a, b], i) => (
                <span key={b} className={`mask ${i === 2 ? "text-coral" : ""}`}>
                  <span style={{ animationDelay: `${0.1 + i * 0.14}s` }}>
                    {a} <br className="sm:hidden" />
                    {b}
                  </span>
                </span>
              ))}
            </h1>
            <p className="lead rise mt-8 max-w-xl text-paper/80" style={{ animationDelay: "0.6s" }}>
              Thriving Across Borders is a story of global leadership, personal reinvention and the strengths that help us
              navigate change. Through experiences spanning continents, cultures, motherhood, loss and career
              transformation, Jess Banuelos Nair explores what it means to lead with humanity, stay grounded in your values
              and build a meaningful life in a rapidly changing world.
            </p>
            <div className="rise mt-9 flex flex-wrap gap-3" style={{ animationDelay: "0.75s" }}>
              <Link href="/book" className="btn">
                Explore the book
              </Link>
              <Link href="/about" className="btn btn-ghost">
                Meet Jess
              </Link>
            </div>
          </div>

          <div className="relative h-[34rem] sm:h-[40rem] lg:h-auto">
            <Figure
              src="/images/hero-black.webp"
              alt="Jess Banuelos Nair, seated, wearing black"
              width={1071}
              height={1866}
              eager
              className="!absolute inset-x-0 bottom-0 top-8"
            />
            <Link
              href="/book"
              className="rise group absolute bottom-5 left-0 z-10 flex items-center gap-4 bg-paper p-3 pr-5 text-charcoal shadow-2xl lg:-left-24"
              style={{ animationDelay: "1s" }}
            >
              <Image src="/images/cover.jpg" alt="" width={1334} height={2000} sizes="64px" className="h-auto w-14 -rotate-6 shadow-lg transition-transform duration-300 group-hover:rotate-0" />
              <span className="text-sm leading-snug">
                <strong className="block">{site.book}</strong>
                <span className="link">View the book</span>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Route ticker */}
      <div aria-hidden className="overflow-hidden bg-coral py-4 text-ink">
        <div className="ticker">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0">
              {[...route, ...route].map((place, i) => (
                <li key={i} className="display flex items-center gap-8 pr-8 text-xl">
                  {place}
                  <svg viewBox="0 0 40 10" className="w-10 stroke-ink" fill="none">
                    <path d="M0 8Q20-2 40 8" strokeWidth="1.5" strokeDasharray="3 3" />
                  </svg>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* The book */}
      <section className="section">
        <div className="shell grid items-center gap-16 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:gap-24">
          <Reveal x={-40} y={0}>
            <Book />
          </Reveal>
          <div>
            <Reveal>
              <h2 className="display h-lg">
                A journey beyond <span className="text-coral-deep">geographical and personal borders</span>
              </h2>
              <div className="lead mt-7 space-y-4 text-slate">
                <p>
                  Born in apartheid-era South Africa, of Indian heritage, and now living in Spain, Jessica Banuelos Nair has
                  built a life and career across four continents.
                </p>
                <p>
                  As a Managing Director at Accenture, global transformation leader, entrepreneur and author, she has spent
                  more than two decades helping organisations and individuals navigate change, growth and transformation.
                </p>
                <p>Through her personal story and professional experiences, she explores a question relevant to all of us:</p>
                <p className="font-bold text-charcoal">
                  How do we stay rooted in our values while remaining open to who we can become?
                </p>
              </div>
            </Reveal>
            <ul className="mt-10">
              {themes.map((t, i) => (
                <li key={t} className="row">
                  <Reveal delay={i * 0.08} y={20}>
                    <p className="display h-md py-4">{t}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
            <Link href="/book" className="btn btn-dark mt-8">
              Discover the book
            </Link>
          </div>
        </div>
      </section>

      {/* Meet Jess */}
      <section className="bg-charcoal text-paper">
        <div className="grid lg:grid-cols-2">
          <Wipe className="min-h-[30rem] sm:min-h-[44rem]">
            <Parallax className="absolute -inset-y-10 inset-x-0" distance={40}>
              <Image
                src="/images/portrait-white.jpg"
                alt="Jess Banuelos Nair smiling, wearing a white suit"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-[50%_28%]"
              />
            </Parallax>
          </Wipe>
          <div className="section flex items-center px-5 sm:px-12 xl:px-24">
            <Reveal className="max-w-xl">
              <h2 className="display h-xl">
                Meet Jess <span className="block text-coral">Banuelos Nair</span>
              </h2>
              <p className="lead mt-8 text-paper/80">
                Global transformation executive, People-Centred Leader, Managing Director at Accenture and author of
                Thriving Across Borders. Having lived and worked across four continents, she brings a distinctive
                perspective on leadership, resilience, cultural intelligence and human potential.
              </p>
              <p className="lead mt-5 text-paper/80">Her work is driven by a simple belief:</p>
              <p className="mt-4 border-l-4 border-coral pl-5 text-xl font-bold">
                People thrive when they remain rooted in their values while staying open to growth, change and possibility.
              </p>
              <Link href="/about" className="btn mt-10">
                More about Jess
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* A life across borders */}
      <section className="section bg-ink text-paper">
        <div className="shell">
          <Reveal className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end">
            <h2 className="display h-xl">
              One life. Many borders. <span className="text-coral">Countless lessons.</span>
            </h2>
            <p className="text-grey">
              From South Africa to the United States, Great Britain, New Zealand, Spain and the Nordic countries, each
              place brought new perspectives, challenges and opportunities. So did the personal borders, barriers and
              boundaries she crossed along the way. Together they shaped Jess&apos;s understanding of identity,
              belonging, leadership and the many ways a person can grow.
            </p>
          </Reveal>
          <div className="mt-16">
            <WorldRoute />
          </div>
        </div>
      </section>

      {/* Ideas */}
      <section className="section">
        <div className="shell">
          <h2 className="display h-lg max-w-2xl">Ideas behind the journey</h2>
          <ul className="mt-14 grid border-l border-t border-charcoal/20 sm:grid-cols-2 lg:grid-cols-4">
            {ideas.map((idea, i) => (
              <li key={idea.title} className="tile flex min-h-[20rem] flex-col justify-between gap-10 border-b border-r border-charcoal/20 p-7">
                <svg viewBox="0 0 64 64" className="size-16 stroke-current" fill="none" strokeWidth="1.5" aria-hidden>
                  <circle cx="32" cy="32" r="30" />
                  <ellipse cx="32" cy="32" rx={30 - i * 8} ry="30" />
                  <path d={`M2 32h60M${6 + i * 2} ${16 + i * 3}h${52 - i * 4}`} />
                </svg>
                <Reveal delay={i * 0.1}>
                  <h3 className="display h-md">{idea.title}</h3>
                  <p className="mt-4">{idea.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Praise heading="Words from readers and leaders" />
      {endorsements.length > 0 && (
        <div className="shell pb-20">
          <Link href="/book" className="btn btn-dark">
            Read more about the book
          </Link>
        </div>
      )}

      {/* Closing */}
      <section className="section relative overflow-hidden bg-coral text-ink">
        <Arcs className="absolute -right-40 -top-24 w-[42rem] !stroke-ink/25" />
        <Reveal className="shell relative">
          <h2 className="display h-xl max-w-5xl">Your next chapter begins beyond your borders.</h2>
          <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,34rem)_auto] lg:items-end lg:justify-between">
            <p className="lead">
              Whether you are building a career at home or abroad, navigating a new chapter in life or rethinking what
              success means to you, <em>Thriving Across Borders</em> invites you to recognise your strengths and consider
              the possibilities beyond familiar boundaries.
            </p>
            <Link href="/book#buy" className="btn btn-dark justify-self-start">
              Get the book
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
