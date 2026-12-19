"use client";

import { useChat } from "@ai-sdk/react";
import { ChatCircle, X } from "@phosphor-icons/react";
import { DefaultChatTransport } from "ai";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useChatUI } from "@/components/chat-state";

const starters = [
  "What's your background?",
  "What have you shipped?",
  "What are you strongest at?",
];

const maxCharacters = 500;

function messageText(parts: { type: string; text?: string }[]) {
  return parts
    .filter((part) => part.type === "text" && part.text)
    .map((part) => part.text)
    .join("");
}

export const CHAT_PANEL_ID = "chat-panel";

/* Wide screens show the chat as a side panel next to the page; narrow screens cover the page with it. */
const wideQuery = "(min-width: 768px)";

function subscribeWide(onChange: () => void) {
  const media = window.matchMedia(wideQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function useWide() {
  return useSyncExternalStore(
    subscribeWide,
    () => window.matchMedia(wideQuery).matches,
    () => false,
  );
}

/* Agent button for the menu bar, with a speech bubble that introduces it. The bubble steps aside (without being
   dismissed) while the phone section menu is open, because it would sit on top of the first menu items. */
export function ChatLauncher({ menuOpen = false }: { menuOpen?: boolean }) {
  const { open, setOpen, hint, setHint } = useChatUI();

  return (
    <div className="relative">
        <AnimatePresence>
          {hint && !open && !menuOpen ? (
            <motion.div
              key="hint"
              role="status"
              initial={{ opacity: 0, y: 10, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              style={{ transformOrigin: "top right" }}
              className="absolute right-0 top-full z-40 mt-4 flex w-60 items-start gap-2 rounded-2xl rounded-tr-sm bg-foreground py-3 pr-2 pl-4 text-sm text-background shadow-[0_18px_40px_-14px_rgb(15_14_13/0.5)]"
            >
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="text-left leading-snug"
              >
                Hi, I&apos;m the agent. Ask me anything about my work and experience.
              </button>
              <button
                type="button"
                onClick={() => setHint(false)}
                className="-mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full text-background/70 hover:bg-background/10 hover:text-background"
                aria-label="Dismiss"
              >
                <X size={12} weight="bold" aria-hidden="true" />
              </button>
            </motion.div>
          ) : null}
        </AnimatePresence>
        <button
          type="button"
          className="relative inline-flex size-11 items-center justify-center rounded-full bg-accent text-background shadow-[inset_0_1px_0_rgb(255_255_255/0.35)] motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.32,0.72,0,1)] motion-safe:active:scale-[0.98]"
          aria-expanded={open}
          aria-label={open ? "Close chat" : "Open chat"}
          aria-controls={CHAT_PANEL_ID}
          onClick={() => setOpen((current) => !current)}
        >
          {hint && !open ? (
            <span
              aria-hidden="true"
              className="absolute inset-0 -z-10 animate-ping rounded-full bg-accent/40"
            />
          ) : null}
          <ChatCircle size={18} weight="light" aria-hidden="true" />
        </button>
    </div>
  );
}

export function ChatWidget() {
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const { open, setOpen } = useChatUI();
  const panelId = CHAT_PANEL_ID;
  const [input, setInput] = useState("");
  const [transport] = useState(
    () => new DefaultChatTransport({ api: "/api/chat" }),
  );
  const { messages, sendMessage, status, error, clearError } = useChat({
    transport,
  });
  const busy = status === "submitted" || status === "streaming";
  const wide = useWide();

  /* Read to screen readers once: "Writing…" while waiting, then the finished reply (not every streamed word). */
  const lastReply = messages.findLast((message) => message.role === "assistant");
  const announcement = busy
    ? "Writing…"
    : status === "ready" && lastReply
      ? messageText(lastReply.parts)
      : "";

  useEffect(() => {
    if (!open) {
      return;
    }

    const panel = panelRef.current;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    inputRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }

      /* Only the full-screen (narrow) chat is modal and keeps focus inside. */
      if (wide || event.key !== "Tab" || !panel) {
        return;
      }

      const items = [
        ...panel.querySelectorAll<HTMLElement>(
          'button, textarea, a[href], [tabindex]:not([tabindex="-1"])',
        ),
      ].filter((item) => !item.hasAttribute("disabled"));

      if (items.length === 0) {
        return;
      }

      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    /* On narrow screens the chat covers the page: lock scrolling and make the page behind it inert,
       so screen readers and keyboards stay in the chat. */
    const behind = wide
      ? []
      : [...document.querySelectorAll<HTMLElement>("body > header, main#content")];
    const previousOverflow = document.body.style.overflow;
    if (!wide) {
      document.body.style.overflow = "hidden";
    }
    for (const element of behind) {
      element.inert = true;
    }

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      for (const element of behind) {
        element.inert = false;
      }
      previouslyFocused?.focus();
    };
  }, [open, setOpen, wide]);

  const ask = (text: string) => {
    const trimmed = text.trim().slice(0, maxCharacters);
    if (!trimmed || busy) {
      return;
    }
    clearError();
    sendMessage({ text: trimmed });
    setInput("");
    /* Keep keyboard and screen-reader users in the chat (a starter button disappears once clicked). */
    inputRef.current?.focus();
  };

  return (
    <>
      <AnimatePresence>
        {open ? (
          <motion.div
            id={panelId}
            ref={panelRef}
            role="dialog"
            aria-modal={wide ? undefined : true}
            aria-label="Chat"
            className="fixed inset-0 z-30 flex flex-col bg-background md:inset-auto md:right-6 md:top-24 md:h-[min(36rem,calc(100dvh-8rem))] md:w-[380px] md:rounded-[2rem] md:border md:border-foreground/10"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ type: "spring", stiffness: 420, damping: 34 }}
          >
            <div className="flex items-center justify-between border-b border-foreground/10 px-5 py-4">
              <p className="text-sm font-medium text-foreground">Ask about the work</p>
              <button
                type="button"
                className="inline-flex size-9 items-center justify-center rounded-full text-muted hover:bg-foreground/5 hover:text-foreground"
                onClick={() => setOpen(false)}
              >
                <X size={16} weight="light" aria-hidden="true" />
                <span className="sr-only">Close chat</span>
              </button>
            </div>
            <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-5 py-5">
              {messages.length === 0 ? (
                <div className="flex flex-col items-start gap-2">
                  {starters.map((starter) => (
                    <button
                      key={starter}
                      type="button"
                      className="rounded-full border border-foreground/15 px-4 py-2 text-left text-sm text-foreground hover:bg-foreground/5"
                      onClick={() => ask(starter)}
                      disabled={busy}
                    >
                      {starter}
                    </button>
                  ))}
                </div>
              ) : (
                messages.map((message) => (
                  <p
                    key={message.id}
                    className={
                      message.role === "user"
                        ? "ml-8 rounded-2xl bg-foreground/10 px-4 py-3 text-sm leading-relaxed text-foreground"
                        : "mr-8 text-sm leading-relaxed text-muted"
                    }
                  >
                    {messageText(message.parts)}
                  </p>
                ))
              )}
              {busy ? (
                <p className="text-sm text-muted" aria-hidden="true">
                  Writing…
                </p>
              ) : null}
              {error ? (
                <p className="text-sm text-foreground" role="alert">
                  The chat could not answer just now.
                </p>
              ) : null}
            </div>
            <p className="sr-only" aria-live="polite">
              {announcement}
            </p>
            <form
              className="border-t border-foreground/10 p-4"
              onSubmit={(event) => {
                event.preventDefault();
                ask(input);
              }}
            >
              <label htmlFor="chat-message" className="sr-only">
                Message
              </label>
              <div className="flex items-end gap-2">
                <textarea
                  id="chat-message"
                  ref={inputRef}
                  value={input}
                  maxLength={maxCharacters}
                  rows={2}
                  placeholder="Ask about the work"
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" && !event.shiftKey) {
                      event.preventDefault();
                      ask(input);
                    }
                  }}
                  className="min-h-12 flex-1 resize-none rounded-2xl border border-foreground/10 bg-transparent px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted"
                />
                <button
                  type="submit"
                  disabled={busy || input.trim().length === 0}
                  className="inline-flex h-12 items-center rounded-full bg-foreground px-4 text-sm font-medium text-background disabled:opacity-40"
                >
                  Send
                </button>
              </div>
            </form>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
