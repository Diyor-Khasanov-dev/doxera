"use client";

import { useEffect, useRef, useState } from "react";

export default function useMobileNavigation() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const menuButton = trigger.current;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const dismiss = () => setOpen(false);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };

    desktop.addEventListener("change", dismiss);
    window.addEventListener("keydown", handleKeyDown);
    closeButton.current?.focus();

    return () => {
      desktop.removeEventListener("change", dismiss);
      window.removeEventListener("keydown", handleKeyDown);
      if (!desktop.matches) menuButton?.focus({ preventScroll: true });
    };
  }, [open]);

  return { open, setOpen, trigger, closeButton };
}
