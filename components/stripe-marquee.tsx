/* Scrolling word band, the same size as the big name. Sits in normal flow, so it stays in place above or below its section. */
export function StripeMarquee({ text, spacing = "mb-12" }: { text: string; spacing?: string }) {
  const half = (
    <div className="flex shrink-0">
      {[0, 1, 2].map((index) => (
        <span key={index} className="px-[0.3em]">
          {text}
          <span className="px-[0.3em] opacity-60">—</span>
        </span>
      ))}
    </div>
  );

  return (
    <div aria-hidden="true" className={`-mx-4 ${spacing} overflow-hidden md:-mx-6`}>
      <div className="marquee-track flex w-max font-display text-[clamp(4.5rem,13vw,11rem)] leading-none font-bold tracking-[-0.04em] whitespace-nowrap text-foreground">
        {half}
        {half}
      </div>
    </div>
  );
}
