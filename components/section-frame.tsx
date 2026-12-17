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
  /* Used as the section's accessible name. Not shown on the page. */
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
      aria-label={title}
      className={`relative overflow-clip scroll-mt-28 px-4 md:px-6 ${spacing} ${tone === "ink" ? "ink" : ""}`}
    >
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
