import Image from "next/image";
import Link from "next/link";
import { Arcs, Figure, JsonLd } from "@/components/Blocks";
import { Reveal, Timeline, Wipe } from "@/components/Motion";
import { breadcrumbs, pageMeta, personId } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "About Jess: an international journey",
  description:
    "Jess Banuelos Nair is an international business leader, technology executive, entrepreneur and author, born in Durban, South Africa, and shaped by life across countries, cultures and personal boundaries.",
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
    text: "Building a home in Europe while continuing to work across international teams deepened her understanding of belonging, leadership and identity.",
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
                <span>An international journey.</span>
              </span>
              <span className="mask text-coral">
                <span style={{ animationDelay: "0.15s" }}>A distinctive perspective.</span>
              </span>
            </h1>
            <p className="lead rise mt-8 max-w-xl text-paper/80" style={{ animationDelay: "0.5s" }}>
              Jess Banuelos Nair is an international business leader, technology executive, entrepreneur and author whose
              life and career have been shaped by movement across countries, cultures and professional environments.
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
        <div className="shell grid gap-14 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <h2 className="display h-lg">Professional experience</h2>
            <p className="lead mt-7 text-slate">
              Jess graduated in Information Technology in 1996 from the former ML Sultan Technikon, now Durban University
              of Technology. From then until she joined Accenture in 2008, she built her programming career, moving to the
              USA at the age of 25 to grow it internationally.
            </p>
            <p className="lead mt-5 text-slate">
              At Accenture she has led large-scale global workforce and business transformation programmes, and she is
              currently a Managing Director. Her career has given her experience in technology, organisational change,
              international collaboration and leadership across cultures.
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
          </Reveal>
          <Reveal delay={0.15} className="self-end bg-charcoal p-8 text-paper sm:p-12">
            <h2 className="display h-lg">
              Entrepreneurship <span className="block text-coral">EnjoyVino</span>
            </h2>
            <p className="lead mt-7 text-paper/80">
              Beyond her corporate career, Jess founded EnjoyVino, a passion project dedicated to bringing South African
              wines to Spain and sharing the stories behind them with the European communities of Marbella, among them
              many Dutch, Swedish, Russian and British residents. The project reflects her interest in connecting
              cultures, people and experiences.
            </p>
            <svg viewBox="0 0 300 70" className="mt-10 w-full stroke-coral" fill="none" aria-hidden>
              <path d="M10 56Q150-34 290 56" strokeWidth="1.5" strokeDasharray="5 6" />
              <circle cx="10" cy="56" r="6" className="fill-coral" />
              <circle cx="290" cy="56" r="6" className="fill-coral" />
            </svg>
            <p className="flex justify-between text-sm font-bold">
              <span>South Africa</span>
              <span>Marbella</span>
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
            <p className="lead mt-7 text-paper/80">
              Jess is a mother to a daughter. She, her husband and their daughter currently live in Marbella, Spain.
              Her story is as much about the roles she holds at home as the ones she holds at work, and motherhood and
              family sit at the heart of her memoir.
            </p>
            <p className="lead mt-5 text-paper/80">
              She was often the only Indian South African woman in the room at executive meetings, a perspective that
              shapes how she leads.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <Reveal className="shell max-w-5xl">
          <h2 className="display h-lg">
            Lead with Humanity. <span className="text-coral-deep">Listen to Understand.</span> Deliver with Impact.
          </h2>
          <p className="lead mt-7 max-w-3xl text-slate">
            Jess&apos;s motto says that she listens before she leads, values people as individuals and believes that
            compassion drives results.
          </p>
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
