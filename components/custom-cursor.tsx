"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";

/* The cursor is only drawn on fine pointers with motion allowed. CSS hides it otherwise. */
export function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 380, damping: 34, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 380, damping: 34, mass: 0.5 });
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) {
      return;
    }

    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    const move = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };
    const over = (event: PointerEvent) => {
      const target = event.target as Element | null;
      setHovering(Boolean(target?.closest("a, button, [data-cursor]")));
    };
    const down = () => setPressed(true);
    const up = () => setPressed(false);

    window.addEventListener("pointermove", move);
    document.addEventListener("pointerover", over);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);

    return () => {
      root.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, [x, y]);

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="cursor-dot pointer-events-none fixed top-0 left-0 z-50 size-2 -ml-1 -mt-1 rounded-full bg-accent"
        style={{ x, y }}
      />
      <motion.div
        aria-hidden="true"
        className="cursor-ring pointer-events-none fixed top-0 left-0 z-50 size-9 -ml-[18px] -mt-[18px] rounded-full border border-accent"
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: pressed ? 0.75 : hovering ? 1.9 : 1,
          backgroundColor: hovering ? "rgb(194 97 63 / 0.14)" : "rgb(194 97 63 / 0)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      />
    </>
  );
}
