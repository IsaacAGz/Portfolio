import { Reveal } from "@/components/reveal";
import { BigWord } from "@/components/big-word";

export function SectionFrame({
  id,
  title,
  tone = "light",
  band,
  bandSpace,
  children,
}: {
  id: string;
  /* The section's heading for screen readers and search engines. Not shown on the page (the big word shows it). */
  title: string;
  tone?: "light" | "ink";
  /* Large visible heading above the content. */
  band?: string;
  /* Leaves room at the top for the big name ("name") or a big word ("word"), which locks above this section. */
  bandSpace?: "name" | "word";
  children: React.ReactNode;
}) {
  const spacing =
    bandSpace === "name"
      ? "pb-24 md:pb-36 pt-[calc(var(--big-name-size)+2.5rem)]"
      : bandSpace === "word"
        ? "pb-24 md:pb-36 pt-[calc(var(--big-word-size)+2.5rem)]"
        : "py-24 md:py-36";

  /* A menu jump lands the section's heading at the scroll padding (6rem, just under the header), not the section's
     top: the negative margin skips the space above the heading. With a band, the heading is the fixed band, which
     locks 40px below the section's top (middle-name.tsx); otherwise it is the big word, after the top padding. */
  const landing = bandSpace ? "-scroll-mt-10" : "-scroll-mt-24 md:-scroll-mt-36";

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`relative min-h-svh overflow-clip px-4 md:px-6 ${landing} ${spacing} ${tone === "ink" ? "ink" : ""}`}
    >
      <h2 id={`${id}-title`} className="sr-only">
        {title}
      </h2>
      <div className="relative z-10">
        <Reveal>
          <div className="mx-auto w-full max-w-6xl">
            {band ? <BigWord text={band} className="mb-4" /> : null}
            <div className="mt-14">{children}</div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
