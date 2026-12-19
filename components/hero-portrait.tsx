"use client";

import { motion, useScroll, useTransform } from "motion/react";

/* The portrait is visible from the first paint (it is the largest element on the page, so it must not fade in),
   and fades out as the visitor scrolls past the hero. It stays in place, so the name behind it stays locked to it. */
export function HeroPortrait({ children }: { children: React.ReactNode }) {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 480], [1, 0]);

  return (
    <motion.div
      className="pointer-events-none absolute inset-x-0 bottom-0 z-0 flex justify-center"
      style={{ opacity }}
    >
      <div className="h-full">{children}</div>
    </motion.div>
  );
}
