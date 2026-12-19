"use client";

import { motion, useReducedMotion } from "motion/react";

/* Card that lifts slightly on hover, with a warmer border and shadow. */
export function ProjectShell({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();

  return (
    <motion.article
      className="rounded-[2rem] border border-foreground/10 bg-foreground/[0.03] p-1.5 transition-[border-color,box-shadow] duration-500 motion-safe:hover:border-accent/50 motion-safe:hover:shadow-[0_24px_60px_rgb(194_97_63/0.18)]"
      whileHover={reduce ? undefined : { y: -3 }}
      transition={{ type: "spring", stiffness: 420, damping: 30 }}
    >
      {children}
    </motion.article>
  );
}
