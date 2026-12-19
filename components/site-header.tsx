"use client";

import { List, X } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useState } from "react";
import { ChatLauncher } from "@/components/chat-widget";
import { profile } from "@/content/profile";
import { sections, type SectionId } from "@/lib/sections";

const navSections = sections.filter((section) => section.id !== "hero");

/* One dark menu bar: name, section links and the agent button. */
export function SiteHeader() {
  const [activeId, setActiveId] = useState<SectionId>("hero");
  const [open, setOpen] = useState(false);
  const menuId = useId();

  /* The current section is the last one whose top has passed a line 40% down the screen. (The hero is sticky, so
     "most visible" always picked it and the pill vanished.) Runs on scroll and resize, at most once per frame. */
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let nextId: SectionId = "hero";
      for (const section of navSections) {
        const node = document.getElementById(section.id);
        if (node && node.getBoundingClientRect().top <= line) {
          nextId = section.id;
        }
      }
      /* The last section is short: at the bottom of the page it is current even if its top never reaches the line. */
      const root = document.documentElement;
      if (window.scrollY + window.innerHeight >= root.scrollHeight - 2) {
        nextId = navSections[navSections.length - 1].id;
      }
      setActiveId((current) => (current === nextId ? current : nextId));
    };

    const schedule = () => {
      if (!frame) {
        frame = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const goTo = (id: SectionId) => {
    setActiveId(id);
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-20 px-4 pt-4 md:px-6">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-30 focus:rounded-full focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:text-foreground"
      >
        Skip to content
      </a>
      <nav aria-label="Sections" className="relative mx-auto max-w-6xl">
        <div className="flex h-14 items-center justify-between gap-3 rounded-full bg-foreground pr-2 pl-2 text-background shadow-[0_18px_40px_-18px_rgb(15_14_13/0.6)]">
          <a
            href="#hero"
            onClick={() => goTo("hero")}
            className="shrink-0 rounded-full px-3 font-display text-lg font-bold tracking-tight text-background min-[420px]:text-xl"
          >
            {profile.name}
          </a>
          <ul className="hidden items-center gap-0.5 md:flex">
            {navSections.map((section) => {
              const active = activeId === section.id;
              return (
                <li key={section.id} className="relative">
                  {active ? (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-accent-strong"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  ) : null}
                  <a
                    href={`#${section.id}`}
                    aria-current={active ? "true" : undefined}
                    onClick={() => goTo(section.id)}
                    className={`relative inline-flex h-9 items-center rounded-full px-3 text-sm transition-colors duration-500 ${
                      active ? "text-background" : "text-background/65 hover:text-background"
                    }`}
                  >
                    {section.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="flex items-center gap-1">
            <ChatLauncher menuOpen={open} />
            {/* Under 420px wide the bar has no room for the word: the button shows its icon only (the word stays for
                screen readers), so the whole bar fits a 360px phone. */}
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center gap-2 rounded-full text-sm text-background min-[420px]:h-9 min-[420px]:w-auto min-[420px]:px-3 md:hidden"
              aria-expanded={open}
              aria-controls={menuId}
              onClick={() => setOpen((current) => !current)}
            >
              <span className="sr-only min-[420px]:not-sr-only">{open ? "Close" : "Sections"}</span>
              {open ? (
                <X size={16} weight="light" aria-hidden="true" />
              ) : (
                <List size={16} weight="light" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {open ? (
            <motion.ul
              id={menuId}
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-x-0 top-[calc(100%+0.5rem)] flex origin-top flex-col rounded-3xl bg-foreground p-2 text-background md:hidden"
            >
              {navSections.map((section) => {
                const active = activeId === section.id;
                return (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      aria-current={active ? "true" : undefined}
                      onClick={() => goTo(section.id)}
                      className={`flex h-11 items-center rounded-2xl px-4 text-sm ${
                        active ? "bg-accent-strong text-background" : "text-background/70 hover:bg-background/10 hover:text-background"
                      }`}
                    >
                      {section.label}
                    </a>
                  </li>
                );
              })}
            </motion.ul>
          ) : null}
        </AnimatePresence>
      </nav>
    </header>
  );
}
