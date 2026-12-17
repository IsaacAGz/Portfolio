"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";

/* Moves its content slower or faster than the page as you scroll. */
export function ScrollParallax({
  speed = 0.15,
  className,
  children,
}: {
  speed?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, (value) => -value * speed);

  return (
    <motion.div className={className} style={{ y }}>
      {children}
    </motion.div>
  );
}

/* Image that drifts inside its frame as the card passes through the viewport. */
export function ParallaxImage({ src, alt, sizes }: { src: string; alt: string; sizes: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      <motion.div className="absolute inset-x-0 -inset-y-[10%]" style={{ y }}>
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover object-top" />
      </motion.div>
    </div>
  );
}
