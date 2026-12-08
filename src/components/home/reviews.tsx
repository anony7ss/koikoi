"use client";
import { useRef } from "react";
import { brand } from "@/config/brand";
import { gsap, useGSAP } from "@/lib/gsap";
import { useLocale } from "@/providers/locale-provider";
import { ArrowIcon } from "../art";

function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className ?? "rev-star"} aria-hidden="true">
      <path d="M10 1.5l2.55 5.17 5.7.83-4.12 4.02.97 5.68L10 14.52 4.9 17.2l.97-5.68L1.75 7.5l5.7-.83L10 1.5z" fill="currentColor" />
    </svg>
  );
}

export function Reviews() {
  const root = useRef<HTMLElement>(null);
  const { t } = useLocale();

  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.fromTo(
      q(".rev-card"),
      { y: 48, opacity: 0 },
      {
        y: 0, opacity: 1, stagger: 0.08, duration: 0.8, ease: "koi", clearProps: "transform",
        scrollTrigger: { trigger: ".rev-grid", start: "top 86%", once: true },
      },
    );
  }, { scope: root });

  return (
    <section ref={root} className="reviews" data-nav="light" data-theme-color="#11100E">
      <div className="rev-head">
        <h2 className="sec-title" data-split>{t.reviews.titleA} <em>{t.reviews.titleEm}</em></h2>
        <div className="rev-score" data-reveal>
          <strong className="rev-avg">4,9</strong>
          <div>
            <div className="rev-stars" aria-label="4.9 / 5">
              {[0, 1, 2, 3, 4].map((n) => <Star key={n} />)}
            </div>
            <span className="rev-meta">{t.reviews.meta}</span>
          </div>
        </div>
      </div>

      <div className="rev-grid">
        {t.reviews.items.map((r) => (
          <article key={r.name} className="rev-card">
            <div className="rev-stars" aria-label="5 / 5">
              {[0, 1, 2, 3, 4].map((n) => <Star key={n} />)}
            </div>
            <p className="rev-quote">&ldquo;{r.quote}&rdquo;</p>
            <footer className="rev-author">
              <strong>{r.name}</strong>
              <span>{r.order}</span>
            </footer>
          </article>
        ))}
      </div>

      <div className="rev-foot">
        <a
          href={brand.googleReviews}
          target="_blank"
          rel="noopener noreferrer"
          className="pill pill-washi pill-big"
        >
          {t.reviews.viewAll} <ArrowIcon />
        </a>
      </div>
    </section>
  );
}
