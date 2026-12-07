import Link from "next/link";
import { FileText } from "lucide-react";
import { Arcs, JsonLd } from "@/components/Blocks";
import { CopyButton } from "@/components/Buttons";
import { Reveal } from "@/components/Motion";
import { pressRelease, shortBio, topics } from "@/lib/content";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import { coverage } from "@/lib/site";

export const metadata = pageMeta({
  title: "Media & Press",
  description:
    "Press release, author biography and interview and speaking topics for journalists, podcast hosts and event organisers. Request an interview with Jess.",
  path: "/media",
});

const releaseText = [
  pressRelease.headline,
  pressRelease.summary,
  ...pressRelease.body,
  "About the author",
  shortBio,
].join("\n\n");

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
            <a href="#press-release" className="btn btn-ghost">
              Press release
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

      <section id="press-release" className="section">
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1fr)]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="display h-lg">Press release</h2>
            <div className="mt-8 flex flex-col items-start gap-3">
              <CopyButton text={releaseText} label="Copy press release" />
              <Link href="/book-sheet" className="btn btn-dark">
                <FileText className="size-4" aria-hidden />
                One-page book sheet
              </Link>
            </div>
          </div>
          <Reveal>
            <article className="border-t-4 border-coral pt-8">
              <h3 className="text-[clamp(1.6rem,3vw,2.5rem)] font-bold leading-[1.15] tracking-tight">
                {pressRelease.headline}
              </h3>
              <p className="lead mt-5 font-bold text-slate">{pressRelease.summary}</p>
              <div className="mt-8 max-w-2xl space-y-5">
                {pressRelease.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <h4 className="mt-10 mb-3 border-t border-charcoal/20 pt-6 font-bold">About the author</h4>
              <p className="max-w-2xl">{shortBio}</p>
              <h4 className="mt-8 mb-3 font-bold">Media contact</h4>
              <p>
                <Link href="/contact?type=media" className="link">
                  Send a media enquiry
                </Link>
              </p>
            </article>
          </Reveal>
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
