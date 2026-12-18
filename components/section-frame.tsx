import { Reveal } from "@/components/reveal";
import { StripeMarquee } from "@/components/stripe-marquee";

export function SectionFrame({
  id,
  title,
  tone = "light",
  marquee,
  bandSpace = false,
  children,
}: {
  id: string;
  /* The section's heading for screen readers and search engines. Not shown on the page (the big band shows it). */
  title: string;
  tone?: "light" | "ink";
  marquee?: string;
  /* Leaves room at the top for the scrolling name, which locks above this section. */
  bandSpace?: boolean;
  children: React.ReactNode;
}) {
  const spacing = bandSpace
    ? "pb-24 md:pb-36 pt-[calc(clamp(4.5rem,13vw,11rem)+2.5rem)]"
    : "py-24 md:py-36";

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`relative overflow-clip scroll-mt-28 px-4 md:px-6 ${spacing} ${tone === "ink" ? "ink" : ""}`}
    >
      <h2 id={`${id}-title`} className="sr-only">
        {title}
      </h2>
      <div className="relative z-10">
        {marquee ? <StripeMarquee text={marquee} spacing="mb-4" /> : null}
        <Reveal>
          <div className="mx-auto w-full max-w-6xl">
            <div className="mt-14">{children}</div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
