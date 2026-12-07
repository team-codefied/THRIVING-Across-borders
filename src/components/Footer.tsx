import Image from "next/image";
import Link from "next/link";
import { nav, site } from "@/lib/site";
import Newsletter from "./Newsletter";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="no-print bg-ink text-paper">
      <div className="shell grid gap-10 border-b border-paper/15 py-14 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 className="display h-lg">
            Stay with <span className="text-coral">the journey.</span>
          </h2>
          <p className="mt-4 max-w-md text-grey">News about the book, conversations and events, sent by email.</p>
        </div>
        <Newsletter />
      </div>

      <div className="shell grid gap-12 py-16 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div>
          <Image
            src="/images/logo.png"
            alt={`${site.name} - ${site.book}`}
            width={900}
            height={188}
            sizes="360px"
            className="h-auto w-full max-w-sm"
          />
          <p className="mt-8 max-w-md text-lg">
            A journey of resilience, leadership and discovering what lies beyond familiar boundaries.
          </p>
          <p className="mt-4 max-w-md text-grey">
            Explore the book, discover Jess&apos;s story and connect about media, speaking and professional
            opportunities.
          </p>
          <SocialLinks className="mt-4 -ml-3" />
        </div>

        <nav aria-label="Footer" className="md:justify-self-end">
          <ul className="grid grid-cols-2 gap-x-10 gap-y-3 md:grid-cols-1">
            {[...nav, { href: "/privacy", label: "Privacy Policy" }].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="nav-link">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/book#buy" className="btn mt-8">
            Get the book
          </Link>
        </nav>
      </div>

      <div className="shell flex flex-wrap justify-between gap-3 border-t border-paper/15 py-6 text-sm text-grey">
        <p>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <p>Published by {site.publisher}</p>
      </div>
    </footer>
  );
}
