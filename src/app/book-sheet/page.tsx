import type { Metadata } from "next";
import Image from "next/image";
import { PrintButton } from "@/components/Buttons";
import { bookDescription, parts, shortBio } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book sheet",
  description: `One-page information sheet for ${site.book} by ${site.name}.`,
  robots: { index: false, follow: true },
};

export default function BookSheet() {
  return (
    <div className="bg-grey/30 py-10 print:bg-transparent print:py-0">
      <div className="no-print shell mb-6 flex max-w-[210mm] justify-end">
        <PrintButton />
      </div>
      <article className="shell max-w-[210mm] bg-paper p-6 text-[0.85rem] leading-normal sm:p-12 print:w-full print:bg-transparent print:p-0 print:text-[9.5pt]">
        <header className="border-b-4 border-coral pb-5">
          <h1 className="display text-[2.4rem]">{site.book}</h1>
          <p className="mt-2 text-base font-bold">{site.name}</p>
          <p className="text-slate">A deeply personal leadership memoir. Published by {site.publisher}.</p>
        </header>
        <div className="mt-6 grid gap-7 sm:grid-cols-[13rem_minmax(0,1fr)] print:grid-cols-[55mm_minmax(0,1fr)]">
          <div>
            <Image src="/images/cover.jpg" alt={`Front cover of ${site.book}`} width={1334} height={2000} sizes="220px" loading="eager" className="h-auto w-full" />
            <h2 className="mt-5 mb-2 font-bold">Four parts</h2>
            <ol className="list-decimal pl-5">
              {parts.map((p) => (
                <li key={p.title}>{p.title}</li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="mb-2 font-bold">About the book</h2>
            {bookDescription.map((p, i) => (
              <p key={i} className="mb-3">
                {p}
              </p>
            ))}
            <h2 className="mt-5 mb-2 font-bold">About the author</h2>
            <p>{shortBio}</p>
          </div>
        </div>
        <footer className="mt-6 border-t border-charcoal/30 pt-3">
          Media and event enquiries: {site.url}/contact
        </footer>
      </article>
    </div>
  );
}
