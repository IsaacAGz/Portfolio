"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "motion/react";
import { useEffect } from "react";

type Shape = {
  className: string;
  style: React.CSSProperties;
  depth: number;
};

/* Each shape sits at a depth. The pointer moves deeper shapes more, which reads as 3D. */
const shapes: Shape[] = [
  { className: "shape-sphere", style: { top: "12%", right: "7%", width: "clamp(7rem, 15vw, 14rem)", aspectRatio: "1" }, depth: 46 },
  { className: "shape-ring", style: { top: "56%", left: "5%", width: "clamp(4rem, 9vw, 8rem)", aspectRatio: "1" }, depth: 24 },
  { className: "shape-capsule", style: { top: "72%", right: "16%", width: "clamp(6rem, 13vw, 12rem)", height: "clamp(2.2rem, 4.5vw, 4rem)", transform: "rotate(-24deg)" }, depth: 58 },
  { className: "shape-blob", style: { top: "34%", left: "44%", width: "clamp(3rem, 6vw, 5.5rem)", aspectRatio: "1" }, depth: 16 },
  { className: "shape-sphere", style: { bottom: "9%", left: "28%", width: "clamp(2.5rem, 4vw, 3.5rem)", aspectRatio: "1" }, depth: 72 },
  { className: "shape-blob", style: { top: "8%", left: "6%", width: "clamp(3rem, 7vw, 6rem)", aspectRatio: "1" }, depth: 30 },
  { className: "shape-ring", style: { top: "24%", right: "30%", width: "clamp(2.5rem, 5vw, 4.5rem)", aspectRatio: "1" }, depth: 50 },
  { className: "shape-capsule", style: { top: "90%", left: "8%", width: "clamp(5rem, 10vw, 9rem)", height: "clamp(1.8rem, 3.5vw, 3rem)", transform: "rotate(18deg)" }, depth: 40 },
  { className: "shape-sphere", style: { top: "46%", right: "4%", width: "clamp(2.5rem, 4vw, 4rem)", aspectRatio: "1" }, depth: 64 },
];

function ShapeLayer({ shape, mx, my }: { shape: Shape; mx: MotionValue<number>; my: MotionValue<number> }) {
  const x = useTransform(mx, (v) => v * shape.depth);
  const y = useTransform(my, (v) => v * shape.depth);

  return (
    <motion.div className="shape" style={{ ...shape.style, transform: undefined, x, y }}>
      <div style={{ transform: shape.style.transform as string | undefined, height: "100%", width: "100%" }}>
        <div className={`shape-float h-full w-full ${shape.className}`} style={{ animationDelay: `${-shape.depth / 10}s` }} />
      </div>
    </motion.div>
  );
}

/* Pointer position for the shapes, shared by every panel so there is one listener and one pair of springs.
   Mouse only: on touch screens a drag is a scroll, so the shapes stay still. */
export function useShapePointer() {
  const reduce = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 60, damping: 20 });
  const my = useSpring(rawY, { stiffness: 60, damping: 20 });

  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) {
      return;
    }
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        return;
      }
      rawX.set(event.clientX / window.innerWidth - 0.5);
      rawY.set(event.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [reduce, rawX, rawY]);

  return { mx, my };
}

export function FloatingShapes({ mx, my }: { mx: MotionValue<number>; my: MotionValue<number> }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {shapes.map((shape, index) => (
        <ShapeLayer key={index} shape={shape} mx={mx} my={my} />
      ))}
    </div>
  );
}
