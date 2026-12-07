"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { PointerEvent } from "react";

/** The approved cover, shown unaltered, as a hardback that turns toward the pointer. */
export default function Book({ eager = false, className = "" }: { eager?: boolean; className?: string }) {
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-34, -4]), { stiffness: 120, damping: 18 });
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [7, -7]), { stiffness: 120, damping: 18 });

  function move(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  }

  return (
    <div
      className={`mx-auto w-[min(100%,24rem)] [perspective:1600px] ${className}`}
      onPointerMove={move}
      onPointerLeave={() => {
        px.set(0);
        py.set(0);
      }}
    >
      <motion.div className="relative mx-5 [transform-style:preserve-3d]" style={{ rotateY, rotateX }}>
        {/* page block */}
        <div
          aria-hidden
          className="absolute right-0 top-[1%] h-[98%] w-10 origin-right bg-[repeating-linear-gradient(90deg,var(--color-paper)_0_2px,var(--color-grey)_2px_3px)] [transform:translateZ(-20px)_rotateY(90deg)_translateX(20px)]"
        />
        <div aria-hidden className="absolute inset-0 bg-ink [transform:translateZ(-40px)] shadow-[40px_50px_60px_-10px_rgb(0_0_0/0.45)]" />
        <div className="relative">
          <Image
            src="/images/cover.jpg"
            alt="Front cover of Thriving Across Borders by Jess Banuelos Nair"
            width={1334}
            height={2000}
            sizes="(min-width: 768px) 360px, 80vw"
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : "auto"}
            className="block h-auto w-full"
          />
          <div aria-hidden className="absolute inset-y-0 left-0 w-[6%] bg-gradient-to-r from-ink/55 via-paper/15 to-transparent" />
        </div>
      </motion.div>
    </div>
  );
}
