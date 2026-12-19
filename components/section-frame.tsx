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
