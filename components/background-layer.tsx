"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { FloatingShapes, useShapePointer } from "@/components/floating-shapes";
import type { MotionValue } from "motion/react";

/* One screen of background: soft blobs, then floating objects on top. */
function Panel({ mx, my }: { mx: MotionValue<number>; my: MotionValue<number> }) {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      <div className="flow-blob flow-blob-a" />
      <div className="flow-blob flow-blob-b" />
      <div className="flow-blob flow-blob-c" />
      <FloatingShapes mx={mx} my={my} />
    </div>
  );
}

/* Fixed background that scrolls at 40% of the page speed, so it drifts behind the content.
   Two identical panels are stacked and the offset wraps, so it never runs out. */
export function BackgroundLayer() {
  const reduce = useReducedMotion();
  const { mx, my } = useShapePointer();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, (value) => {
    if (reduce || typeof window === "undefined") {
      return 0;
    }
    return -((value * 0.4) % window.innerHeight);
  });

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[-10] overflow-hidden">
      <motion.div className="absolute inset-x-0 top-0 h-[200vh]" style={{ y }}>
        <Panel mx={mx} my={my} />
        <Panel mx={mx} my={my} />
      </motion.div>
    </div>
  );
}
