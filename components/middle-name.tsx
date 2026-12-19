"use client";

import { motion, useMotionValue, useMotionValueEvent, useScroll } from "motion/react";
import { useCallback, useEffect, useRef } from "react";
import { profile } from "@/content/profile";

/* Distance from the top of a locked section to the locked band. */
const lockOffset = 40;

/* One large word, fixed behind the page content and the portrait. It does not move on its own: it follows the
   scroll only to stay locked above its section. */
function WordBand({
  label,
  y,
  opacity,
  bandRef,
  align,
}: {
  label: string;
  y: ReturnType<typeof useMotionValue<number>>;
  opacity?: ReturnType<typeof useMotionValue<number>>;
  bandRef: React.RefObject<HTMLDivElement | null>;
  /* "center" behind the portrait; "column" lines up with the section content, like the other big words. */
  align: "center" | "column";
}) {
  return (
    <motion.div
      ref={bandRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[-5] overflow-hidden px-4 text-foreground md:px-6"
      style={{ y, opacity }}
    >
      <p
        className={`font-display leading-none font-bold tracking-[-0.04em] whitespace-nowrap ${
          align === "center" ? "big-name text-center" : "mx-auto max-w-6xl text-[length:var(--big-word-size)]"
        }`}
      >
        {label}
      </p>
    </motion.div>
  );
}

/* Your name. Starts at the middle of the screen behind the portrait, then locks above the About section. */
export function HeroName() {
  const ref = useRef<HTMLDivElement>(null);
  const y = useMotionValue(0);
  const { scrollY } = useScroll();

  const update = useCallback(() => {
    const height = ref.current?.offsetHeight ?? 0;
    let next = window.innerHeight * 0.5 - height / 2;
    const about = document.getElementById("about");
    if (about) {
      next = Math.min(next, about.getBoundingClientRect().top + lockOffset);
    }
    y.set(next);
  }, [y]);

  useMotionValueEvent(scrollY, "change", update);
  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  return <WordBand label={profile.name} y={y} bandRef={ref} align="center" />;
}

/* "Experience". Stays hidden behind the Skills band, appears once the band has passed,
   then locks above the Experience section. */
export function ExperienceName() {
  const ref = useRef<HTMLDivElement>(null);
  const y = useMotionValue(0);
  const opacity = useMotionValue(0);
  const { scrollY } = useScroll();

  const update = useCallback(() => {
    const height = ref.current?.offsetHeight ?? 0;
    let next = window.innerHeight * 0.5 - height / 2;
    const experience = document.getElementById("experience");
    if (experience) {
      next = Math.min(next, experience.getBoundingClientRect().top + lockOffset);
    }
    y.set(next);

    /* Hidden until the Skills section reaches the band. Covered and passed both count as visible,
       because the dark Skills section hides the band while it is covered. */
    const skills = document.getElementById("skills");
    const reached = skills ? skills.getBoundingClientRect().top <= window.innerHeight * 0.5 - height / 2 : false;
    opacity.set(reached ? 1 : 0);
  }, [y, opacity]);

  useMotionValueEvent(scrollY, "change", update);
  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  return <WordBand label="Experience" y={y} opacity={opacity} bandRef={ref} align="column" />;
}
