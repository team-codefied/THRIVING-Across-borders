import Image from "next/image";
import Link from "next/link";
import { Arcs } from "@/components/Blocks";
import Newsletter from "@/components/Newsletter";
import { pageMeta } from "@/lib/seo";
import { amazonUrl, site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Get the book",
  description: `Where to buy ${site.book} by ${site.name}: available on Amazon. South Africa book purchase coming soon.`,
  path: "/buy",
});

/** Where every "Get the book" button points. */
export default function Buy() {
  return (
    <section className="section relative overflow-hidden bg-charcoal text-paper">
      <Arcs className="absolute -right-40 -top-24 w-[42rem] opacity-60 max-lg:opacity-25" />
      <div className="shell relative grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-24">
        <div>
          <h1 className="display h-xl">
            Get the <span className="text-coral">book</span>
          </h1>

          <div className="mt-12 max-w-2xl border-t-4 border-coral pt-8">
            <h2 className="display h-lg">
              South Africa <span className="block text-coral">book purchase coming soon</span>
            </h2>
            <p className="lead mt-5 mb-6 text-paper/80">Leave your email and we will tell you when it is available.</p>
            <Newsletter id="za-list" />
          </div>

          <div className="mt-10 max-w-2xl border-t border-paper/20 pt-8">
            <h2 className="display h-md">All other countries</h2>
            <p className="lead mt-3 text-paper/80">
              <em>{site.book}</em> is available now on Amazon.
            </p>
            <a href={amazonUrl} target="_blank" rel="noopener noreferrer" className="btn mt-6">
              Buy on Amazon
            </a>
          </div>

          <p className="mt-10">
            <Link href="/contact?type=book" className="link">
              Ask about bulk or book club orders
            </Link>
          </p>
        </div>
        <Image
          src="/images/cover.jpg"
          alt={`Front cover of ${site.book}`}
          width={1334}
          height={2000}
          sizes="288px"
          className="hidden h-auto w-full rotate-6 shadow-2xl lg:block"
        />
      </div>
    </section>
  );
}
