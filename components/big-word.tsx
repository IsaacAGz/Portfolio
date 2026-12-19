/* A section's name, shown once in large type as its visible heading. Decorative for screen readers: each section
   also has a real (visually hidden) h2. */
export function BigWord({ text, className = "" }: { text: string; className?: string }) {
  return (
    <p
      aria-hidden="true"
      className={`font-display text-[length:var(--big-word-size)] leading-none font-bold tracking-[-0.04em] whitespace-nowrap text-foreground ${className}`}
    >
      {text}
    </p>
  );
}
