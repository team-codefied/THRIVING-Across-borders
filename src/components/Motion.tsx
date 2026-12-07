"use client";

import { motion, MotionConfig, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

export function MotionRoot({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Fade and lift content in when it scrolls into view. */
export function Reveal({
  children,
  className,
  delay = 0,
  x = 0,
  y = 36,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  x?: number;
  y?: number;
}) {
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

/** Image curtain: a coral panel wipes away to show the content. */
export function Wipe({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative overflow-hidden ${className ?? ""}`}>
      {children}
      <motion.div
        aria-hidden
        data-curtain
        className="absolute inset-0 origin-right bg-coral"
        initial={{ scaleX: 1 }}
        whileInView={{ scaleX: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1.1, ease }}
      />
    </div>
  );
}

/** Moves its content slower or faster than the page. */
export function Parallax({
  children,
  className,
  distance = 60,
}: {
  children: ReactNode;
  className?: string;
  distance?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  return (
    <div ref={ref} className={className}>
      <motion.div className="h-full" style={reduced ? undefined : { y }}>
        {children}
      </motion.div>
    </div>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });
  return <motion.div aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-coral" style={{ scaleX }} />;
}

/** Vertical journey line that draws itself as the reader moves down. */
export function Timeline({ items }: { items: { kicker: string; title: string; text: string }[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  return (
    <ol ref={ref} className="relative">
      <span aria-hidden className="absolute left-[7px] top-2 bottom-2 w-px bg-current opacity-20" />
      <motion.span
        aria-hidden
        className="absolute left-[6px] top-2 bottom-2 w-[3px] origin-top bg-coral"
        style={{ scaleY: scrollYProgress }}
      />
      {items.map((item) => (
        <li key={item.title} className="relative pb-16 pl-12 last:pb-0 md:pl-20">
          <motion.span
            aria-hidden
            className="absolute left-0 top-1.5 size-[15px] rotate-45 border-2 border-coral bg-ink"
            initial={{ scale: 0.4 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, margin: "0px 0px -25% 0px" }}
          />
          <Reveal>
            <p className="mb-2 font-bold text-coral">{item.kicker}</p>
            <h3 className="display h-lg mb-4">{item.title}</h3>
            <p className="lead max-w-xl text-grey">{item.text}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
