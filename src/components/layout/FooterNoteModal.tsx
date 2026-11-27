"use client";

import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";
import { t, type Locale } from "@/lib/i18n";

/** Shared, accessible modal used by the footer notes. */
export function FooterNoteModal({
  open,
  onClose,
  titleId,
  eyebrow,
  title,
  body,
  icon,
  locale = "en",
}: {
  open: boolean;
  onClose: () => void;
  titleId: string;
  eyebrow: string;
  title: ReactNode;
  body: string;
  icon: ReactNode;
  locale?: Locale;
}) {
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose, open]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#02060d]/90 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md overflow-hidden rounded-3xl border border-brand-teal/35 bg-[linear-gradient(160deg,rgba(10,26,42,0.98),rgba(4,10,20,0.99))] p-6 text-center shadow-[0_0_80px_-18px_rgba(94,234,212,0.55)] sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-70"
        >
          <div className="absolute -left-16 -top-16 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(94,234,212,0.22),transparent_68%)] blur-2xl" />
          <div className="absolute -bottom-20 -right-14 h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(242,179,61,0.2),transparent_70%)] blur-2xl" />
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label={t(locale, "footer.dedicationClose")}
          className="absolute end-4 top-4 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-text-secondary transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal/70"
        >
          <X aria-hidden="true" className="h-4 w-4" />
        </button>

        <div className="relative">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-brand-teal/40 bg-brand-teal/10 shadow-glow">
            {icon}
          </span>

          <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.28em] text-brand-teal">
            {eyebrow}
          </p>
          <h2
            id={titleId}
            className="mt-2 font-serif text-2xl font-semibold leading-snug text-white sm:text-3xl"
          >
            {title}
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-text-secondary sm:text-[15px]">
            {body}
          </p>
        </div>
      </div>
    </div>
  );
}
