import Image from "next/image";
import { HeroPortrait } from "@/components/hero-portrait";

/* The hero is pinned at the top. The big name sits behind the portrait, in MiddleName. */
export function HeroStage({ name }: { name: string }) {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="hero-stage sticky top-0 z-0 -mt-[4.5rem] h-dvh overflow-hidden"
    >
      <div className="relative h-full">
        <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-0" />
        <HeroPortrait>
          <div
            aria-hidden="true"
            className="hero-portrait relative h-[min(88dvh,940px)] w-[min(92vw,760px)]"
          >
            <Image
              src="/images/portrait.webp"
              alt=""
              fill
              priority
              sizes="(min-width: 768px) 760px, 92vw"
              className="object-contain object-bottom"
            />
          </div>
        </HeroPortrait>
        <h1 id="hero-title" className="sr-only">{name}</h1>
      </div>
    </section>
  );
}
