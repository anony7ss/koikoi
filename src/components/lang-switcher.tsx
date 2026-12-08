"use client";
import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/providers/locale-provider";
import type { Locale } from "@/i18n/translations";

const OPTIONS: { code: Locale; short: string; label: string }[] = [
  { code: "pt", short: "PT", label: "Português" },
  { code: "en", short: "EN", label: "English" },
  { code: "ja", short: "JP", label: "日本語" },
];

export function LangSwitcher({ variant = "nav" }: { variant?: "nav" | "menu" | "bio" }) {
  const { locale, setLocale, t } = useLocale();
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (variant === "menu") {
    return (
      <div className="lang-inline" role="group" aria-label={t.nav.langAria}>
        {OPTIONS.map((opt) => (
          <button
            key={opt.code}
            type="button"
            className={`lang-chip${locale === opt.code ? " is-on" : ""}`}
            onClick={() => setLocale(opt.code)}
            aria-pressed={locale === opt.code}
          >
            {opt.label}
          </button>
        ))}
      </div>
    );
  }

  const current = OPTIONS.find((o) => o.code === locale) ?? OPTIONS[0];

  return (
    <div ref={wrap} className={`lang-wrap lang-${variant}`}>
      <button
        type="button"
        className={variant === "bio" ? "bio-top-btn lang-bio-btn" : "pill pill-ghost lang-btn"}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={t.nav.langAria}
        onClick={() => setOpen((v) => !v)}
      >
        <svg viewBox="0 0 24 24" className="lang-globe" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
        </svg>
        <span>{current.short}</span>
      </button>

      {open && (
        <div className="lang-pop" role="listbox" aria-label={t.nav.langAria}>
          {OPTIONS.map((opt) => (
            <button
              key={opt.code}
              type="button"
              role="option"
              aria-selected={locale === opt.code}
              className={`lang-opt${locale === opt.code ? " is-on" : ""}`}
              onClick={() => { setLocale(opt.code); setOpen(false); }}
            >
              <b>{opt.short}</b>
              <span>{opt.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
