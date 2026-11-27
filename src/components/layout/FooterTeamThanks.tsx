"use client";

import { useState } from "react";
import { Users } from "lucide-react";
import { FooterNoteModal } from "./FooterNoteModal";
import { t, type Locale } from "@/lib/i18n";

/** Footer thank-you note for the whole GRAVERSE team. */
export function FooterTeamThanks({ locale = "en" }: { locale?: Locale }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <p className="flex flex-wrap items-center justify-center gap-1.5">
        <span>{t(locale, "footer.teamThanksLead")}</span>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-label={t(locale, "footer.teamThanksOpen")}
          className="group relative inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-sm font-semibold text-brand-teal underline decoration-brand-teal/40 decoration-1 underline-offset-4 transition duration-300 hover:text-white hover:decoration-brand-amber hover:drop-shadow-[0_0_14px_rgba(94,234,212,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#040a14]"
        >
          {t(locale, "footer.teamThanksButton")}
          <Users
            aria-hidden="true"
            className="h-3.5 w-3.5 text-brand-amber transition-transform duration-300 group-hover:scale-110"
          />
        </button>
      </p>

      <FooterNoteModal
        open={open}
        onClose={() => setOpen(false)}
        titleId="footer-team-thanks-title"
        eyebrow={t(locale, "footer.teamThanksEyebrow")}
        title={
          <>
            {t(locale, "footer.teamThanksTitle")}{" "}
            <span className="bg-gradient-to-r from-brand-teal via-brand-amber to-brand-magenta bg-clip-text text-transparent drop-shadow-[0_0_14px_rgba(251,191,36,0.45)]">
              GRAVERSE
            </span>
          </>
        }
        body={t(locale, "footer.teamThanksBody")}
        icon={<Users aria-hidden="true" className="h-5 w-5 text-brand-teal" />}
        locale={locale}
      />
    </>
  );
}
