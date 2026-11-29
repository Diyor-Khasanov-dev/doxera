"use client";

import { useLayoutEffect, useId, useRef, type ReactNode } from "react";

export default function ResponsiveDialog({
  label,
  onDismiss,
  children,
}: {
  label: string;
  onDismiss: () => void;
  children: ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const labelId = useId();

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const previousFocus = document.activeElement;
    dialog.showModal();

    return () => {
      dialog.close();
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="responsive-dialog"
      aria-labelledby={labelId}
      onCancel={(event) => {
        event.preventDefault();
        onDismiss();
      }}
    >
      <span id={labelId} className="sr-only">{label}</span>
      {children}
    </dialog>
  );
}
