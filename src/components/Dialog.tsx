"use client";

import { useLanguage } from "@/components/Preferences";
import { useLayoutEffect, useRef, type ReactNode, type KeyboardEventHandler } from "react";
import { X } from "lucide-react";

export function Dialog({
  title,
  onClose,
  children,
  wide = false,
  full = false,
  onKeyDown,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
  wide?: boolean;
  full?: boolean;
  onKeyDown?: KeyboardEventHandler<HTMLDialogElement>;
}) {
  const { t } = useLanguage();
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = ref.current!;
    const opener = document.activeElement;
    dialog.showModal();
    return () => {
      dialog.close();
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      ref={ref}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (event.key !== "Tab") return;
        const controls = event.currentTarget.querySelectorAll<HTMLElement>(
          "button:enabled, a[href], input:enabled, select:enabled",
        );
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.target === (event.shiftKey ? first : last)) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
        }
      }}
      data-full={full}
      aria-label={title}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className={`fixed inset-0 m-auto max-h-[94dvh] w-[94vw] overflow-hidden rounded-2xl border border-rule bg-surface text-ink ${wide ? "max-w-6xl" : "max-w-xl"}`}
    >
      <div className={full ? "flex h-dvh flex-col" : "flex max-h-[93dvh] flex-col"}>
        <div className="flex items-center justify-between gap-3 border-b border-rule px-4 py-1">
          <span className="text-sm font-semibold">{title}</span>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("Close dialog")}
            className="grid size-11 shrink-0 place-items-center rounded-lg hover:bg-raised"
          >
            <X size={19} />
          </button>
        </div>
        <div className="overflow-y-auto overscroll-contain">{children}</div>
      </div>
    </dialog>
  );
}
