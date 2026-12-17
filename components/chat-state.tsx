"use client";

import { createContext, useContext, useEffect, useMemo, useState, type Dispatch, type SetStateAction } from "react";

type ChatUI = {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  hint: boolean;
  setHint: Dispatch<SetStateAction<boolean>>;
};

const ChatUIContext = createContext<ChatUI | null>(null);

/* Shared chat state: the launcher lives in the menu bar, the panel is elsewhere in the page. */
export function ChatUIProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [hint, setHint] = useState(false);

  /* Introduce the agent shortly after load. It stays until the visitor opens it or dismisses it. */
  useEffect(() => {
    const show = setTimeout(() => setHint(true), 1500);
    return () => clearTimeout(show);
  }, []);

  const value = useMemo(() => ({ open, setOpen, hint, setHint }), [open, hint]);

  return <ChatUIContext.Provider value={value}>{children}</ChatUIContext.Provider>;
}

export function useChatUI() {
  const value = useContext(ChatUIContext);
  if (!value) {
    throw new Error("useChatUI must be used inside ChatUIProvider");
  }
  return value;
}
