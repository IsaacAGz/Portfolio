import { SectionFrame } from "@/components/section-frame";
import { profile } from "@/content/profile";

const listHeading = "font-mono text-xs tracking-[0.15em] text-muted uppercase";

/* Role and pitch first, then the about text, then education and certification (Isaac, 2026-12-19). */
export function AboutSection() {
  return (
    <SectionFrame id="about" title="About" bandSpace="name">
      <div className="flex max-w-[65ch] flex-col gap-6">
        <p className="font-mono text-sm tracking-[0.15em] text-accent-strong uppercase">{profile.role}</p>
        <p className="font-display text-3xl leading-tight font-semibold tracking-[-0.02em] text-foreground md:text-5xl">
          {profile.pitch}
        </p>
        {profile.about.map((paragraph) => (
          <p key={paragraph} className="text-lg leading-relaxed text-muted md:text-xl">
            {paragraph}
          </p>
        ))}
      </div>
      <div className="mt-16 grid gap-10 border-t border-foreground/10 pt-10 md:grid-cols-2">
        <div>
          <h3 className={listHeading}>Education</h3>
          <ul className="mt-5 flex flex-col gap-5">
            {profile.education.map((item) => (
              <li key={item.credential}>
                <p className="text-base text-foreground md:text-lg">{item.credential}</p>
                <p className="mt-1 text-sm text-muted">
                  {item.school} · {item.dates}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className={listHeading}>Certification</h3>
          <ul className="mt-5 flex flex-col gap-5">
            {profile.certifications.map((item) => (
              <li key={item.name}>
                <p className="text-base text-foreground md:text-lg">{item.name}</p>
                <p className="mt-1 text-sm text-muted">
                  {item.issuer} · {item.dates}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SectionFrame>
  );
}
