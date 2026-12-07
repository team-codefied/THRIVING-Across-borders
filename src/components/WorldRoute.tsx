"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

// Coordinates match public/images/world-dots.svg (viewBox 0 0 144 71)
const places = [
  { name: "South Africa", note: "Where the story begins", x: 82, y: 54.6 },
  { name: "United States", note: "New workplace cultures", x: 28.5, y: 24.2 },
  { name: "Great Britain", note: "A professional voice", x: 69, y: 16.5 },
  { name: "New Zealand", note: "Perspective on balance", x: 141.5, y: 60.6 },
  { name: "Spain", note: "New roots", x: 67.5, y: 24.2 },
  { name: "Nordic countries", note: "Wider responsibility", x: 75.5, y: 10.4 },
];

function arc(a: { x: number; y: number }, b: { x: number; y: number }) {
  const lift = Math.min(18, Math.hypot(b.x - a.x, b.y - a.y) * 0.28);
  return `M${a.x} ${a.y}Q${(a.x + b.x) / 2} ${Math.max(1, Math.min(a.y, b.y) - lift)} ${b.x} ${b.y}`;
}

export default function WorldRoute() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (!inView || held || reduced) return;
    const t = setInterval(() => setActive((i) => (i + 1) % places.length), 2200);
    return () => clearInterval(t);
  }, [inView, held, reduced]);

  return (
    <div ref={ref}>
      <svg viewBox="-3 -2 150 74" className="mx-auto w-full max-w-5xl overflow-visible" aria-hidden>
        <image href="/images/world-dots.svg" x="0" y="0" width="144" height="71" />
        {places.slice(1).map((p, i) => (
          <motion.path
            key={p.name}
            d={arc(places[i], p)}
            fill="none"
            className="stroke-coral"
            strokeWidth="0.35"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.9 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1, delay: 0.2 + i * 0.55, ease: "easeInOut" }}
          />
        ))}
        {places.map((p, i) => (
          <g key={p.name}>
            {active === i && <circle cx={p.x} cy={p.y} r="1.3" className="ping fill-none stroke-coral" strokeWidth="0.3" />}
            <circle cx={p.x} cy={p.y} r={active === i ? 1.5 : 0.9} className={active === i ? "fill-paper" : "fill-coral"} />
          </g>
        ))}
      </svg>

      <ol className="mt-10 grid grid-cols-2 gap-x-5 gap-y-6 md:grid-cols-3 lg:grid-cols-6">
        {places.map((p, i) => (
          <li key={p.name}>
            <button
              type="button"
              onClick={() => {
                setActive(i);
                setHeld(true);
              }}
              onPointerEnter={() => {
                setActive(i);
                setHeld(true);
              }}
              onPointerLeave={() => setHeld(false)}
              aria-pressed={active === i}
              className="w-full cursor-pointer border-t-2 border-paper/20 pt-3 text-left transition-colors aria-pressed:border-coral"
            >
              <span className="block font-bold">{p.name}</span>
              <span className="block text-sm text-grey">{p.note}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
