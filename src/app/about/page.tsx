import Image from "next/image";
import Link from "next/link";
import { Arcs, Figure, JsonLd } from "@/components/Blocks";
import { Reveal, Timeline, Wipe } from "@/components/Motion";
import { breadcrumbs, pageMeta, personId } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "About Jess: leading across cultures",
  description:
    "Jess Banuelos Nair is a global transformation executive, author and people-centred leader, born in South Africa, of Indian heritage, and now living in Spain.",
  path: "/about",
});

const journey = [
  {
    kicker: "Durban, South Africa",
    title: "Where the story begins",
    text: "Growing up in apartheid-era South Africa shaped the foundations of Jess's identity and her understanding of resilience, opportunity and belonging.",
  },
  {
    kicker: "The United States and Great Britain",
    title: "Finding a professional voice",
    text: "New environments brought opportunities to grow, adapt and build an international career while learning to navigate different workplace cultures.",
  },
  {
    kicker: "New Zealand",
    title: "A different perspective on balance",
    text: "Life in a new setting contributed to Jess's reflections on wellbeing, work and the importance of making room for life beyond professional responsibilities.",
  },
  {
    kicker: "The wider European journey",
    title: "New roots, wider responsibility",
    text: "Building a home in Spain while continuing to work across international teams deepened her understanding of belonging, leadership and identity.",
  },
];

export default function About() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ProfilePage", url: `${site.url}/about`, mainEntity: { "@id": personId } }} />
      <JsonLd data={breadcrumbs("About", "/about")} />

      <section className="relative overflow-hidden bg-charcoal text-paper">
        <div className="shell grid lg:min-h-[max(38rem,calc(100svh-4.75rem))] lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)]">
          <div className="relative z-10 flex flex-col justify-center py-14">
            <h1 className="display text-[clamp(2.3rem,5.4vw,4.9rem)]">
              <span className="mask">
                <span>Thriving across borders.</span>
              </span>
              <span className="mask text-coral">
                <span style={{ animationDelay: "0.15s" }}>Leading across cultures.</span>
              </span>
            </h1>
            <p className="lead rise mt-8 max-w-xl text-paper/80" style={{ animationDelay: "0.5s" }}>
              Jess Banuelos Nair is a global transformation executive, author and people-centred leader whose life and
              career span four continents. Born in South Africa, of Indian heritage, and now living in Spain, she has built
              a career helping organisations and individuals navigate change, growth and transformation while staying
              grounded in their values.
            </p>
          </div>
          <div className="relative h-[34rem] sm:h-[40rem] lg:h-auto">
            <Figure
              src="/images/cutout-white.webp"
              alt="Jess Banuelos Nair seated, wearing a white suit"
              width={922}
              height={1697}
              eager
              className="!absolute inset-x-0 bottom-0 top-8"
            />
          </div>
        </div>
      </section>

      <section className="section bg-ink text-paper">
        <div className="shell grid gap-14 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="display h-xl">
              Her <span className="text-coral">journey</span>
            </h2>
            <Image src="/images/logo-mark.png" alt="" width={512} height={477} sizes="260px" className="mt-10 hidden h-auto w-64 lg:block" />
          </div>
          <Timeline items={journey} />
        </div>
      </section>

      <section className="section">
        <div className="shell grid grid-cols-[minmax(0,1fr)] gap-14 lg:grid-cols-[repeat(2,minmax(0,1fr))] lg:gap-24">
          <Reveal>
            <h2 className="display h-lg">Professional experience</h2>
            <p className="lead mt-7 text-slate">
              As a Managing Director at <strong className="font-bold uppercase text-charcoal">Accenture</strong>, Jess leads large-scale digital transformation programmes for global
              organisations, helping businesses achieve their strategic objectives and realise value faster.
            </p>
            <p className="lead mt-5 text-slate">
              With nearly three decades of experience leading multicultural teams, she has learned that technical
              expertise alone does not guarantee successful delivery. Understanding people, connecting across
              nationalities and providing the right support are equally essential. Cross-cultural fluency is central to
              her leadership, enabling her to build trust, unite diverse teams and achieve positive outcomes for
              clients.
            </p>
            <p className="lead mt-5 text-slate">
              Passionate about empowering people to grow, thrive and enjoy the journey, she believes that organisations
              thrive when people do.
            </p>
            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8">
              {[
                ["1996", "Graduated in Information Technology"],
                ["Age 25", "Moved to the USA to grow her programming career"],
                ["2008", "Joined Accenture"],
                ["Today", "Managing Director"],
              ].map(([year, what]) => (
                <div key={year} className="flex flex-col border-t-4 border-coral pt-4">
                  <dt className="order-2 text-slate">{what}</dt>
                  <dd className="display text-[clamp(2.2rem,4.6vw,3.8rem)]">{year}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-10 text-sm italic text-slate">All that is written here is in compliance with Accenture.</p>
          </Reveal>
          <Reveal delay={0.15} className="self-end bg-charcoal p-8 text-paper sm:p-12">
            <h2 className="display text-[clamp(1.3rem,6.6vw,2rem)] lg:text-[clamp(1.6rem,2.7vw,2.7rem)]">
              Entrepreneurship <span className="block text-coral">EnjoyVino</span>
            </h2>
            <p className="lead mt-7 text-paper/80">
              Outside her corporate career, Jess founded EnjoyVino, a passion project that brings together people,
              cultures and stories through South African wine experiences in Europe.
            </p>
            <p className="lead mt-5 text-paper/80">
              The initiative reflects a belief that meaningful connections often begin around shared experiences and
              conversations.
            </p>
            <svg viewBox="0 0 300 70" className="mt-10 w-full stroke-coral" fill="none" aria-hidden>
              <path d="M10 56Q150-34 290 56" strokeWidth="1.5" strokeDasharray="5 6" />
              <circle cx="10" cy="56" r="6" className="fill-coral" />
              <circle cx="290" cy="56" r="6" className="fill-coral" />
            </svg>
            <p className="flex justify-between text-sm font-bold">
              <span>South Africa</span>
              <span>Europe</span>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section bg-ink text-paper">
        <div className="shell grid items-center gap-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-24">
          <Wipe className="relative aspect-[3/4] w-full max-w-md justify-self-center lg:justify-self-start">
            <Image
              src="/images/about-home.jpg"
              alt="Jess Banuelos Nair smiling, seated in a pink armchair"
              fill
              sizes="(min-width: 1024px) 28rem, 90vw"
              className="object-cover object-[50%_35%]"
            />
          </Wipe>
          <Reveal>
            <h2 className="display h-lg">
              The person <span className="text-coral">behind the career</span>
            </h2>
            <div className="lead mt-7 space-y-5 text-paper/80">
              <p>Jess believes that success should never be defined by a single role.</p>
              <p>
                Currently living in Marbella, Spain, with her husband and daughter, she has experienced firsthand the
                opportunities and challenges of building a life across cultures, countries and life stages.
              </p>
              <p>
                As a wife, mother, executive and author, she understands the challenges and rewards of balancing ambition,
                family, personal growth and leadership.
              </p>
              <p>These experiences inspired one of the central ideas explored throughout her writing:</p>
              <p className="display h-md text-coral">The Architecture of Life.</p>
              <p>
                The belief that a meaningful life is built by designing the relationships, experiences and priorities that
                matter most.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <Reveal className="shell max-w-5xl">
          <h2 className="display h-lg">
            Anchor in Values. <span className="text-coral-deep">Adapt with Courage.</span> Thrive Across Borders.
          </h2>
        </Reveal>
      </section>

      <section className="bg-charcoal text-paper">
        <div className="grid lg:grid-cols-2">
          <div className="section order-2 flex items-center px-5 sm:px-12 lg:order-1 xl:px-24">
            <Reveal className="max-w-xl">
              <h2 className="display h-lg">
                Rooted in who you are. <span className="text-coral">Open to what you can become.</span>
              </h2>
              <p className="lead mt-8 text-paper/80">
                Jess&apos;s perspective is shaped by curiosity, personal strengths, human connection and the belief that a
                meaningful life is built through more than professional milestones. Her story explores how we can embrace
                new places and possibilities while remaining connected to the values and experiences that define us.
              </p>
            </Reveal>
          </div>
          <Wipe className="order-1 min-h-[30rem] sm:min-h-[44rem] lg:order-2">
            <Image
              src="/images/about-rooted.jpg"
              alt="Jess Banuelos Nair seated against a white column, looking into the distance"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-[60%_30%]"
            />
          </Wipe>
        </div>
      </section>

      <section className="section relative overflow-hidden bg-coral text-ink">
        <Arcs className="absolute -right-40 -top-24 w-[38rem] !stroke-ink/25" />
        <Reveal className="shell relative">
          <h2 className="display h-xl">Connect</h2>
          <p className="lead mt-7 max-w-2xl">
            Interested in Jess&apos;s work, her book or a potential collaboration? She welcomes relevant enquiries from
            readers, media, event organisers and professional communities.
          </p>
          <Link href="/contact" className="btn btn-dark mt-9">
            Get in touch
          </Link>
        </Reveal>
      </section>
    </>
  );
}
