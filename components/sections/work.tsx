import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import { ProjectShell } from "@/components/project-shell";
import { SectionFrame } from "@/components/section-frame";
import { profile } from "@/content/profile";

function ProjectLinks({
  liveUrl,
  repoUrl,
}: {
  liveUrl?: string;
  repoUrl?: string;
}) {
  return (
    <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
      {liveUrl ? (
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm text-foreground motion-safe:transition-colors motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.32,0.72,0,1)] hover:text-accent"
        >
          Live site
          <ArrowUpRight size={14} weight="light" aria-hidden="true" />
        </a>
      ) : null}
      {repoUrl ? (
        <a
          href={repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-muted motion-safe:transition-colors motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.32,0.72,0,1)] hover:text-foreground"
        >
          Source
        </a>
      ) : null}
    </div>
  );
}

/* A project without a screenshot yet shows a plain placeholder in the same frame. */
function ProjectFrame({ image, alt }: { image?: string; alt?: string }) {
  return (
    <div
      className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-2xl border border-foreground/10"
      aria-hidden={image ? undefined : true}
    >
      {image ? (
        <Image src={image} alt={alt ?? ""} fill sizes="(min-width: 768px) 22rem, 100vw" className="object-cover object-top" />
      ) : (
        <p className="font-mono text-xs tracking-[0.15em] text-muted uppercase">Screenshot coming soon</p>
      )}
    </div>
  );
}

function projectImage(project: object) {
  if (!("image" in project) || typeof project.image !== "string") {
    return undefined;
  }

  return project.image;
}

function ProjectBody({
  name,
  summary,
  stack,
  featured,
}: {
  name: string;
  summary: string;
  stack: readonly string[];
  featured?: boolean;
}) {
  return (
    <>
      <h3
        className={
          featured
            ? "font-display text-5xl leading-none tracking-tight text-foreground md:text-6xl"
            : "font-display text-3xl leading-tight tracking-tight text-foreground md:text-4xl"
        }
      >
        {name}
      </h3>
      <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-muted">{summary}</p>
      <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-1">
        {stack.map((item) => (
          <li key={item} className="font-mono text-xs text-muted">
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}

function ProjectCard({
  project,
  featured = false,
}: {
  project: (typeof profile.projects)[number];
  featured?: boolean;
}) {
  return (
    <ProjectShell>
      <div className="grid items-center gap-8 rounded-[calc(2rem-0.375rem)] bg-background p-8 shadow-[inset_0_1px_0_rgb(255_255_255/0.6)] md:grid-cols-[minmax(0,1fr)_minmax(16rem,22rem)] md:p-12">
        <div>
          <ProjectBody
            name={project.name}
            summary={project.summary}
            stack={project.stack}
            featured={featured}
          />
          <ProjectLinks
            liveUrl={"liveUrl" in project ? project.liveUrl : undefined}
            repoUrl={"repoUrl" in project ? project.repoUrl : undefined}
          />
        </div>
        <ProjectFrame image={projectImage(project)} alt={"imageAlt" in project ? project.imageAlt : undefined} />
      </div>
    </ProjectShell>
  );
}

export function WorkSection() {
  return (
    <SectionFrame id="work" title="Work" band="Work">
      <div className="flex flex-col gap-4">
        {profile.projects.map((project, index) => (
          <ProjectCard key={project.name} project={project} featured={index === 0} />
        ))}
      </div>
    </SectionFrame>
  );
}
