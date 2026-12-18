"use client";

import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";

/* The portrait is visible from the first paint (it is the largest element on the page, so it must not fade in),
   follows the pointer with a slight tilt, and dissolves as the visitor scrolls past the hero.
   It stays in place, so the name behind it stays locked to it. */
export function HeroPortrait({ children }: { children: React.ReactNode }) {
  const { scrollY } = useScroll();
  const scrolled = useTransform(scrollY, [0, 480], [0, 1]);

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 260, damping: 26 });
  const sy = useSpring(py, { stiffness: 260, damping: 26 });
  const rotateY = useTransform(sx, [0, 1], [-4, 4]);
  const rotateX = useTransform(sy, [0, 1], [3, -3]);

  const opacity = useTransform(scrolled, (s) => 1 - s);
  const filter = useTransform(scrolled, (s) => `blur(${s * 12}px)`);

  const onMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width);
    py.set((event.clientY - rect.top) / rect.height);
  };

  return (
    <motion.div
      className="pointer-events-none absolute inset-x-0 bottom-0 z-0 flex justify-center"
      style={{ opacity, filter }}
      onPointerMove={onMove}
    >
      <motion.div style={{ rotateX, rotateY, transformPerspective: 1200 }} className="pointer-events-auto h-full">
        {children}
      </motion.div>
    </motion.div>
  );
}
