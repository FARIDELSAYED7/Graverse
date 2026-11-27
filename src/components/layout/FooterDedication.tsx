"use client";

import { useEffect, useState } from "react";
import { Sparkles, X } from "lucide-react";
import { t, type Locale } from "@/lib/i18n";

/**
 * Footer dedication: a small, bright tribute to a future astronomer.
 *
 * The name is deliberately a button rather than a link — it opens an
 * in-page note instead of navigating away — so the footer stays a footer.
 */
export function FooterDedication({ locale = "en" }: { locale?: Locale }) {
  const [open, setOpen] = useState(false);
  const name = t(locale, "footer.dedicationName");

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <p className="flex flex-wrap items-center justify-center gap-1.5 sm:justify-start">
        <span>{t(locale, "footer.madeBy")}</span>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-label={`${t(locale, "footer.dedicationOpen")} ${name}`}
          className="group relative inline-flex items-center rounded-full bg-gradient-to-r from-brand-teal via-brand-amber to-brand-magenta bg-clip-text px-1.5 py-0.5 text-sm font-bold text-transparent drop-shadow-[0_0_10px_rgba(94,234,212,0.45)] transition duration-300 hover:from-white hover:via-brand-amber hover:to-brand-magenta hover:drop-shadow-[0_0_18px_rgba(251,191,36,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#040a14]"
        >
          {name}
          <Sparkles
            aria-hidden="true"
            className="ms-0.5 h-3 w-3 text-brand-amber transition-transform duration-300 group-hover:rotate-12 group-hover:scale-125"
          />
        </button>
      </p>

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="footer-dedication-title"
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#02060d]/90 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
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
              onClick={() => setOpen(false)}
              aria-label={t(locale, "footer.dedicationClose")}
              className="absolute end-4 top-4 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-text-secondary transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal/70"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>

            <div className="relative">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-brand-teal/40 bg-brand-teal/10 shadow-glow">
                <Sparkles aria-hidden="true" className="h-5 w-5 text-brand-teal" />
              </span>

              <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.28em] text-brand-teal">
                {t(locale, "footer.dedicationEyebrow")}
              </p>
              <h2
                id="footer-dedication-title"
                className="mt-2 font-serif text-2xl font-semibold leading-snug text-white sm:text-3xl"
              >
                {t(locale, "footer.dedicationTitle")}{" "}
                <span className="bg-gradient-to-r from-brand-teal via-brand-amber to-brand-magenta bg-clip-text text-transparent drop-shadow-[0_0_14px_rgba(251,191,36,0.45)]">
                  {name}
                </span>
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-text-secondary sm:text-[15px]">
                {t(locale, "footer.dedicationBody")}
              </p>

              <div className="mt-6 flex items-center justify-center gap-2 text-xs text-text-muted">
                <span aria-hidden="true" className="h-px w-8 bg-brand-teal/40" />
                {t(locale, "footer.dedicationSignature")}
                <span aria-hidden="true" className="h-px w-8 bg-brand-amber/40" />
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
