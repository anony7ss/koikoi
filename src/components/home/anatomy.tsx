"use client";
import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { useLocale } from "@/providers/locale-provider";

const POS = ["c1", "c2", "c3", "c4"] as const;

export function Anatomy() {
  const root = useRef<HTMLElement>(null);
  const { t } = useLocale();

  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const rings = q<SVGCircleElement>(".ana-ring");
    rings.forEach((r) => {
      const len = r.getTotalLength();
      gsap.set(r, { strokeDasharray: len, strokeDashoffset: len });
    });

    const mm = gsap.matchMedia();

    mm.add("(min-width: 961px)", () => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top 75%", end: "bottom 75%", scrub: 0.65 },
      });
      tl.to(rings, { strokeDashoffset: 0, stagger: 0.14, ease: "none" }, 0)
        .fromTo(q(".ana-roll"), { rotation: -22, scale: 0.86 }, { rotation: 14, scale: 1.04, ease: "none" }, 0)
        .fromTo(q(".ana-card"), { y: 36, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.14, ease: "power2.out" }, 0.08);
    });

    // No mobile, anéis e roll acompanham o scroll 1:1 no centro enquanto cada camada aparece no tempo certo
    mm.add("(max-width: 960px)", () => {
      const centerTl = gsap.timeline({
        scrollTrigger: { trigger: ".anatomy-center", start: "top 88%", end: "bottom 25%", scrub: true },
      });
      centerTl
        .to(rings, { strokeDashoffset: 0, stagger: 0.12, ease: "none" }, 0)
        .fromTo(q(".ana-roll"), { rotation: -18, scale: 0.88 }, { rotation: 14, scale: 1.03, ease: "none" }, 0);

      q(".ana-card").forEach((card) => {
        gsap.fromTo(
          card,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: "koi",
            clearProps: "transform",
            scrollTrigger: { trigger: card, start: "top 90%", once: true },
          },
        );
      });
    });

    return () => mm.revert();
  }, { scope: root });

  return (
    <section ref={root} className="anatomy" data-nav="light" data-theme-color="#11100E">
      <div className="anatomy-head">
        <h2 className="sec-title" data-split>{t.anatomy.titleA} <em>{t.anatomy.titleEm}</em></h2>
      </div>

      <div className="anatomy-grid">
        <div className="anatomy-center">
          <svg className="ana-rings" viewBox="0 0 500 500" aria-hidden="true">
            <circle className="ana-ring" cx="250" cy="250" r="230" />
            <circle className="ana-ring" cx="250" cy="250" r="186" />
          </svg>
          <div className="ana-roll">
            <Image src="/images/sushi/uramaki-philadelphia.webp" alt="Uramaki Philadelphia" width={680} height={680} loading="eager" decoding="async" sizes="(max-width: 700px) 78vw, 400px" />
          </div>
        </div>

        {t.anatomy.layers.map((c, i) => (
          <article key={POS[i]} className={`ana-card ${POS[i]}`}>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
