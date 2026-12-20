"use client";

import { motion, useMotionValue, useMotionValueEvent, useScroll } from "motion/react";
import { useCallback, useEffect, useRef } from "react";
import { profile } from "@/content/profile";

/* Distance from the top of a locked section to the locked band. */
const lockOffset = 40;

/* A band's extra vertical shift, in px, set from the scroll position. */
type Shift = ReturnType<typeof useMotionValue<number>>;

/* One large word, fixed behind the page content and the portrait. It does not move on its own: it follows the
   scroll only to stay locked above its section. CSS alone centres it on the screen (top 50%, then up by half its
   height), so it is in place on the first paint; `y` is only the extra upward shift that locks it to its section. */
function WordBand({
  label,
  y,
  opacity,
  bandRef,
  align,
}: {
  label: string;
  y: Shift;
  opacity?: ReturnType<typeof useMotionValue<number>>;
  bandRef: React.RefObject<HTMLDivElement | null>;
  /* "center" behind the portrait; "column" lines up with the section content, like the other big words. */
  align: "center" | "column";
}) {
  return (
    <motion.div
      ref={bandRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-1/2 z-[-5] px-4 text-foreground md:px-6"
      style={{ y, opacity }}
    >
      <div className="-translate-y-1/2 overflow-hidden">
        <p
          className={`font-display leading-none font-bold tracking-[-0.04em] whitespace-nowrap ${
            align === "center" ? "big-name text-center" : "mx-auto max-w-6xl text-[length:var(--big-word-size)]"
          }`}
        >
          {label}
        </p>
      </div>
    </motion.div>
  );
}

/* Where a band's visible top edge rests, from the top of the screen, when it is centred (no shift). The box's top
   is the CSS 50% plus the current shift; the text then sits half its height higher. */
function restingTop(band: HTMLDivElement, y: Shift) {
  return band.getBoundingClientRect().top - y.get() - band.offsetHeight / 2;
}

/* Upward shift (0 or less) that keeps a centred band from going lower than `lockOffset` below the section's top. */
function lockShift(band: HTMLDivElement, y: Shift, section: HTMLElement | null) {
  if (!section) {
    return 0;
  }
  return Math.min(0, section.getBoundingClientRect().top + lockOffset - restingTop(band, y));
}

/* Your name. Starts at the middle of the screen behind the portrait, then locks above the About section. */
export function HeroName() {
  const ref = useRef<HTMLDivElement>(null);
  const y = useMotionValue(0);
  const { scrollY } = useScroll();

  const update = useCallback(() => {
    if (ref.current) {
      y.set(lockShift(ref.current, y, document.getElementById("about")));
    }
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
    const band = ref.current;
    if (!band) {
      return;
    }
    y.set(lockShift(band, y, document.getElementById("experience")));

    /* Hidden until the Skills section reaches the band. Covered and passed both count as visible,
       because the dark Skills section hides the band while it is covered. */
    const skills = document.getElementById("skills");
    const reached = skills ? skills.getBoundingClientRect().top <= restingTop(band, y) : false;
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
