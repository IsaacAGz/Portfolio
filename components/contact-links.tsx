import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { Magnetic } from "@/components/magnetic";

const iconNest =
  "flex size-8 items-center justify-center rounded-full transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-px group-hover:scale-110";

const press =
  "transition-[transform,background-color,color,border-color] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.97]";

function OutlineLink({ href, label }: { href: string; label: string }) {
  return (
    <Magnetic>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor
        className={`group inline-flex items-center gap-3 rounded-full border border-foreground/15 py-1.5 pr-1.5 pl-5 text-sm font-medium text-foreground hover:border-accent hover:text-accent ${press}`}
      >
        {label}
        <span className={`${iconNest} bg-foreground/10 text-foreground group-hover:bg-accent group-hover:text-background`}>
          <ArrowUpRight size={16} weight="light" aria-hidden="true" />
        </span>
      </a>
    </Magnetic>
  );
}

export function ContactLinks({
  email,
  linkedin,
  github,
}: {
  email: string;
  linkedin: string;
  github: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Magnetic strength={0.35}>
        <a
          href={`mailto:${email}`}
          data-cursor
          className={`group inline-flex items-center gap-3 rounded-full bg-accent py-1.5 pr-1.5 pl-5 text-sm font-medium text-background hover:brightness-110 ${press}`}
        >
          Email
          <span className={`${iconNest} bg-background text-foreground`}>
            <ArrowUpRight size={16} weight="light" aria-hidden="true" />
          </span>
        </a>
      </Magnetic>
      <OutlineLink href={linkedin} label="LinkedIn" />
      <OutlineLink href={github} label="GitHub" />
    </div>
  );
}
