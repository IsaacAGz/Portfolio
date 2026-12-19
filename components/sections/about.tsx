import { SectionFrame } from "@/components/section-frame";
import { profile } from "@/content/profile";

export function AboutSection() {
  return (
    <SectionFrame id="about" title="About" bandSpace="name">
      <div className="flex max-w-[65ch] flex-col gap-6">
        {profile.about.map((paragraph, index) =>
          index === 0 ? (
            <p key={paragraph} className="font-display text-3xl leading-tight font-semibold tracking-[-0.02em] text-foreground md:text-5xl">
              {paragraph}
            </p>
          ) : (
            <p key={paragraph} className="text-lg leading-relaxed text-muted md:text-xl">
              {paragraph}
            </p>
          ),
        )}
      </div>
    </SectionFrame>
  );
}
