"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";

/* Card that lifts on hover and tilts toward the pointer in 3D. */
export function ProjectShell({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 360, damping: 28 });
  const sy = useSpring(py, { stiffness: 360, damping: 28 });
  const rotateY = useTransform(sx, [0, 1], [-5, 5]);
  const rotateX = useTransform(sy, [0, 1], [5, -5]);

  const onMove = (event: React.PointerEvent<HTMLElement>) => {
    if (reduce || event.pointerType !== "mouse") {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width);
    py.set((event.clientY - rect.top) / rect.height);
  };

  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <motion.article
      className="rounded-[2rem] border border-foreground/10 bg-foreground/[0.03] p-1.5 transition-[border-color,box-shadow] duration-500 motion-safe:hover:border-accent/50 motion-safe:hover:shadow-[0_24px_60px_rgb(255_90_31/0.18)]"
      style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 1000 }}
      whileHover={reduce ? undefined : { y: -8 }}
      transition={{ type: "spring", stiffness: 420, damping: 30 }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      {children}
    </motion.article>
  );
}
