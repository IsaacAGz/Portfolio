import { ContactLinks } from "@/components/contact-links";
import { Reveal } from "@/components/reveal";
import { BigWord } from "@/components/big-word";
import { profile } from "@/content/profile";

export function ContactSection() {
  return (
    /* At least one screen tall, so a menu jump can bring the heading to the top even though this is the last section.
       The negative margin skips the top padding, as in SectionFrame. */
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="ink relative min-h-svh overflow-clip -scroll-mt-12 px-4 md:-scroll-mt-16 pt-12 pb-16 md:px-6 md:pt-16 md:pb-20"
    >
      <h2 id="contact-title" className="sr-only">
        Contact
      </h2>
      <div className="relative z-10">
        <Reveal>
          <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-8">
            <BigWord text="Contact" />
            <ContactLinks
              email={profile.email}
              linkedin={profile.linkedin}
              github={profile.github}
              resume={profile.resumeUrl}
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
