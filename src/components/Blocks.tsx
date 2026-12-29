import Image from "next/image";
import { endorsements } from "@/lib/site";
import { Reveal } from "./Motion";

export function JsonLd({ data }: { data: object }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
  );
}

/** The meridian arcs from the logo, drawn in on page load. */
export function Arcs({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" fill="none" aria-hidden className={`pointer-events-none stroke-coral ${className}`}>
      <path className="arc" pathLength={1} d="M52 318C8 246 20 140 92 78s190-64 262 6" strokeWidth="3" strokeLinecap="round" />
      <path className="arc" pathLength={1} d="M26 346c70 22 126-2 188-24s112-30 160-8" strokeWidth="3" strokeLinecap="round" />
      <circle className="arc stroke-paper/15" pathLength={1} cx="200" cy="200" r="196" strokeWidth="1" />
    </svg>
  );
}

/** A portrait cutout standing in front of the arcs, bottom-aligned to its section. */
export function Figure({
  src,
  alt,
  width,
  height,
  eager = false,
  className = "",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  eager?: boolean;
  className?: string;
}) {
  return (
    <div className={`relative flex items-end justify-center ${className}`}>
      <Arcs className="absolute left-1/2 top-[2%] aspect-square w-[118%] max-w-[36rem] -translate-x-1/2" />
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        sizes="(min-width: 1024px) 480px, 80vw"
        className="rise relative h-full w-auto max-w-full object-contain object-bottom [mask-image:linear-gradient(to_bottom,black_84%,transparent)]"
      />
    </div>
  );
}

/** Hidden until approved endorsements are added in lib/site.ts. */
export function Praise() {
  if (!endorsements.length) return null;
  return (
    <section className="section bg-blush">
      <div className="shell">
        <h2 className="mb-12">
          <span className="block text-sm font-bold uppercase tracking-[0.2em] text-coral-deep">Praise for</span>
          <em className="mt-2 block font-serif text-[clamp(2.2rem,4.6vw,4rem)] leading-tight">Thriving Across Borders</em>
        </h2>
        <div className="grid gap-6 lg:grid-cols-3">
          {endorsements.map((e, i) => (
            <Reveal key={e.name} delay={i * 0.1} className="h-full">
              <figure className="flex h-full flex-col bg-paper p-8">
                <span aria-hidden className="font-serif text-7xl leading-[0.8] text-coral">
                  “
                </span>
                <blockquote className="mt-3 grow">{e.quote}</blockquote>
                <figcaption className="mt-7 before:mb-4 before:block before:h-0.5 before:w-10 before:bg-coral">
                  <strong className="block uppercase">{e.name}</strong>
                  <span className="text-slate">{e.role}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
