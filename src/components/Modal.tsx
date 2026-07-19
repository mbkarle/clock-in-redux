"use client";

import { useEffect, useRef, type ReactNode } from "react";

export type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
};

/**
 * A dialog wrapper over the native `<dialog>` element, which supplies focus
 * trapping, the top layer, and Escape-to-close.
 */
export function Modal({ open, onClose, title, children }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        // Clicks land on the dialog itself only when they hit the backdrop.
        if (event.target === ref.current) onClose();
      }}
      aria-label={title}
      className="m-auto w-[min(30rem,92vw)] rounded-3xl border border-border bg-surface p-6 text-foreground shadow-2xl backdrop:bg-black/40 backdrop:backdrop-blur-sm"
    >
      {/* Children mount only while open, so their state starts fresh each time. */}
      {open ? (
        <>
          <h2 className="mb-5 text-center text-lg font-semibold">{title}</h2>
          {children}
        </>
      ) : null}
    </dialog>
  );
}
