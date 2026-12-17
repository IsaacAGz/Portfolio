"use client";

import { animate, motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect } from "react";

/* The portrait comes in out of focus, follows the pointer with a slight tilt,
   and dissolves as the visitor scrolls past the hero. It stays in place, so the name behind it stays locked to it. */
export function HeroPortrait({ children }: { children: React.ReactNode }) {
  const intro = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrolled = useTransform(scrollY, [0, 480], [0, 1]);

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 260, damping: 26 });
  const sy = useSpring(py, { stiffness: 260, damping: 26 });
  const rotateY = useTransform(sx, [0, 1], [-4, 4]);
  const rotateX = useTransform(sy, [0, 1], [3, -3]);

  useEffect(() => {
    const controls = animate(intro, 1, { duration: 1.6, ease: [0.16, 1, 0.3, 1] });
    return () => controls.stop();
  }, [intro]);

  const opacity = useTransform([intro, scrolled], ([i, s]) => (i as number) * (1 - (s as number)));
  const filter = useTransform(
    [intro, scrolled],
    ([i, s]) => `blur(${(1 - (i as number)) * 14 + (s as number) * 12}px)`,
  );

  const onMove = (event: React.PointerEvent<HTMLDivElement>) => {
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
