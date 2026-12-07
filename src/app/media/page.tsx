import Image from "next/image";
import Link from "next/link";
import { ArrowDownToLine, FileText } from "lucide-react";
import { Arcs, JsonLd } from "@/components/Blocks";
import { CopyButton } from "@/components/Buttons";
import { Reveal } from "@/components/Motion";
import { bookDescription, shortBio, topics } from "@/lib/content";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import { coverage, pressReleases } from "@/lib/site";

export const metadata = pageMeta({
  title: "Media & Press",
  description:
    "Press biography, interview and speaking topics, cover art and author photographs for journalists, podcast hosts and event organisers. Request an interview with Jess.",
  path: "/media",
});

const assets = [
  { title: "Author portrait, black", file: "jess-banuelos-nair-portrait-black.jpg", preview: "/images/portrait-black.jpg" },
  { title: "Author portrait, white", file: "jess-banuelos-nair-portrait-white.jpg", preview: "/images/portrait-white.jpg" },
  { title: "Book front cover", file: "thriving-across-borders-cover.jpg", preview: "/images/cover.jpg" },
];

export default function Media() {
  return (
    <>
      <JsonLd data={breadcrumbs("Media & Press", "/media")} />

      <section className="relative overflow-hidden bg-charcoal text-paper">
        <Arcs className="absolute -right-24 top-2 w-[40rem] opacity-70 max-lg:opacity-30" />
        <div className="shell relative flex flex-col justify-center py-20 lg:min-h-[34rem]">
          <h1 className="display h-xl max-w-4xl">
            <span className="mask">
              <span>Stories, conversations</span>
            </span>
            <span className="mask text-coral">
              <span style={{ animationDelay: "0.15s" }}>&amp; perspectives</span>
            </span>
          </h1>
          <p className="lead rise mt-8 max-w-2xl text-paper/80" style={{ animationDelay: "0.45s" }}>
            The experiences behind <em>Thriving Across Borders</em> open conversations about leadership, identity,
            resilience and the realities of building a life and career across cultures. For media, speaking and interview
            enquiries, explore the topics below or get in touch.
          </p>
          <div className="rise mt-9 flex flex-wrap gap-3" style={{ animationDelay: "0.6s" }}>
            <Link href="/contact?type=media" className="btn">
              Request an interview
            </Link>
            <a href="#assets" className="btn btn-ghost">
              Media assets
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1fr)]">
          <h2 className="display h-lg">Press biography</h2>
          <Reveal>
            <p className="text-[clamp(1.2rem,2vw,1.6rem)] leading-relaxed">{shortBio}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <CopyButton text={shortBio} label="Copy short biography" />
              <Link href="/about" className="btn btn-dark">
                Read the extended biography
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-ink text-paper">
        <div className="shell">
          <h2 className="display h-lg mb-12">
            Interview &amp; speaking <span className="text-coral">topics</span>
          </h2>
          <ul>
            {topics.map((t) => (
              <li key={t.title} className="row">
                <Reveal y={20}>
                  <div className="grid gap-3 py-8 md:grid-cols-2 md:items-baseline md:gap-12">
                    <h3 className="display h-md">{t.title}</h3>
                    <p className="text-grey">{t.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="assets" className="section">
        <div className="shell">
          <h2 className="display h-lg">Media assets</h2>
          <p className="mt-5 max-w-2xl text-slate">
            Please <Link href="/contact?type=media" className="link">get in touch</Link> to confirm image credit and usage
            before publishing.
          </p>
          <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {assets.map((a, i) => (
              <li key={a.file}>
                <Reveal delay={i * 0.1}>
                  <a href={`/press/${a.file}`} download className="group block">
                    <span className="relative block aspect-[2/3] overflow-hidden bg-charcoal">
                      <Image
                        src={a.preview}
                        alt={a.title}
                        fill
                        sizes="(min-width: 1024px) 26rem, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </span>
                    <span className="flex items-center justify-between gap-4 border-b-2 border-charcoal py-4 transition-colors group-hover:border-coral">
                      <span>
                        <strong className="block">{a.title}</strong>
                        <span className="text-sm text-slate">Download JPG, high resolution</span>
                      </span>
                      <ArrowDownToLine aria-hidden className="shrink-0 transition-transform group-hover:translate-y-1" />
                    </span>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
          <div className="mt-12 flex flex-wrap gap-3">
            <Link href="/book-sheet" className="btn btn-dark">
              <FileText className="size-4" aria-hidden />
              One-page book sheet
            </Link>
            <CopyButton text={bookDescription.join("\n\n")} label="Copy book description" />
          </div>
          {pressReleases.length > 0 && (
            <div className="mt-16">
              <h3 className="display h-md mb-5">Press releases</h3>
              <ul>
                {pressReleases.map((r) => (
                  <li key={r.url} className="row py-5">
                    <a href={r.url} className="link font-bold">
                      {r.title}
                    </a>
                    <span className="ml-4 text-slate">{r.date}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <section className="section bg-charcoal text-paper">
        <div className="shell">
          <h2 className="display h-lg mb-10">In the media</h2>
          {coverage.length ? (
            <ul>
              {coverage.map((c) => (
                <li key={c.url} className="row py-6">
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className="link text-xl font-bold">
                    {c.title}
                  </a>
                  <p className="mt-2 text-grey">{c.outlet}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="lead border-t border-paper/20 pt-8 text-grey">
              Media features and conversations will be shared here.
            </p>
          )}
        </div>
      </section>

      <section className="section bg-coral text-ink">
        <Reveal className="shell">
          <h2 className="display h-xl">Media enquiries</h2>
          <p className="lead mt-7 max-w-2xl">
            For interview requests, podcast invitations, speaking opportunities and media enquiries, please use the contact
            form and select “Media &amp; Press”. Include the intended topic, publication or programme, preferred dates and
            any relevant deadlines.
          </p>
          <Link href="/contact?type=media" className="btn btn-dark mt-9">
            Make a media enquiry
          </Link>
        </Reveal>
      </section>
    </>
  );
}
