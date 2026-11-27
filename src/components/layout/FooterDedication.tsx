"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { FooterNoteModal } from "./FooterNoteModal";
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

  return (
    <>
      <p className="flex flex-wrap items-center justify-center gap-1.5">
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

      <FooterNoteModal
        open={open}
        onClose={() => setOpen(false)}
        titleId="footer-dedication-title"
        eyebrow={t(locale, "footer.dedicationEyebrow")}
        title={
          <>
            {t(locale, "footer.dedicationTitle")}{" "}
            <span className="bg-gradient-to-r from-brand-teal via-brand-amber to-brand-magenta bg-clip-text text-transparent drop-shadow-[0_0_14px_rgba(251,191,36,0.45)]">
              {name}
            </span>
          </>
        }
        body={t(locale, "footer.dedicationBody")}
        icon={<Sparkles aria-hidden="true" className="h-5 w-5 text-brand-teal" />}
        locale={locale}
      />
    </>
  );
}
