"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/lib/site";
import SocialLinks from "./SocialLinks";
import { ScrollProgress } from "./Motion";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const wide = window.matchMedia("(min-width: 1180px)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <header className="no-print sticky top-0 z-50 bg-ink text-paper">
      <a href="#main" className="btn absolute left-4 top-3 z-10 -translate-y-24 focus:translate-y-0">
        Skip to content
      </a>
      <div className="shell flex h-[4.75rem] items-center justify-between gap-2 sm:gap-4">
        <Link href="/" className="shrink-0" aria-label={`${site.name}, ${site.book}: home`}>
          <Image
            src="/images/logo.png"
            alt={`${site.name} - ${site.book}`}
            width={900}
            height={188}
            loading="eager"
            sizes="260px"
            className="h-auto w-[9.5rem] min-[400px]:w-[11rem] sm:w-[15.5rem]"
          />
        </Link>

        <nav aria-label="Main" className="hidden min-[1180px]:block">
          <ul className="flex gap-7">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="nav-link" aria-current={pathname === item.href ? "page" : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <SocialLinks className="hidden min-[1180px]:flex" />
          <Link href="/book#buy" className="btn !min-h-11 whitespace-nowrap max-[359px]:!hidden max-sm:!px-3 max-sm:!text-[0.68rem] sm:!px-5">
            Get the book
          </Link>
          <button
            type="button"
            className="grid size-11 cursor-pointer place-items-center min-[1180px]:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </div>
      <ScrollProgress />

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="absolute inset-x-0 top-full flex h-[calc(100dvh-4.75rem)] flex-col overflow-y-auto bg-ink min-[1180px]:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label="Mobile" className="shell pt-6">
              <ul>
                {nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    className="border-b border-paper/15"
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.06 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className="display block py-4 text-3xl aria-[current=page]:text-coral"
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="shell mt-8 mb-10 flex flex-col items-start gap-5">
              <Link href="/book#buy" onClick={() => setOpen(false)} className="btn w-full">
                Get the book
              </Link>
              <SocialLinks />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
