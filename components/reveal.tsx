"use client";

import { motion, useReducedMotion } from "motion/react";

const ease = [0.16, 1, 0.3, 1] as const;

/* Fades a section in once, with a small rise. Off when motion is reduced: the server cannot know that setting, so it
   always sends the hidden start; the .reveal rule in globals.css shows the section from the first paint instead. */
export function Reveal({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className="reveal"
      initial={reduce ? false : { opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.3, ease }}
    >
      {children}
    </motion.div>
  );
}
