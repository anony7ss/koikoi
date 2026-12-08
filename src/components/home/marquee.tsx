"use client";
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useLocale } from "@/providers/locale-provider";
import { KaisoText } from "../kaiso-word";

/** Faixa infinita com 3 repetições por metade (6 ciclos totais): nunca deixa vazio à direita em nenhuma tela ou idioma. */
export function Marquee() {
  const root = useRef<HTMLDivElement>(null);
  const { t, locale } = useLocale();

  useGSAP(() => {
    const track = root.current?.querySelector(".marquee-track");
    if (!track) return;
    const tween = gsap.fromTo(track, { xPercent: 0 }, { xPercent: -50, duration: 54, repeat: -1, ease: "none" });
    ScrollTrigger.create({
      trigger: root.current,
      start: "top bottom",
      end: "bottom top",
      onUpdate(self) {
        const v = Math.min(3.5, Math.abs(self.getVelocity()) / 420);
        gsap.to(tween, { timeScale: 1 + v, duration: 0.35, overwrite: true });
      },
    });
  }, { scope: root, dependencies: [locale], revertOnUpdate: true });

  return (
    <div ref={root} className="marquee" data-nav="light" data-theme-color="#E5392A" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((half) => (
          <div key={half} className="marquee-group">
            {[0, 1, 2].map((rep) =>
              t.marquee.map((text, i) => (
                <span key={`${half}-${rep}-${i}`} className="marquee-item">
                  <span><KaisoText>{text}</KaisoText></span>
                  <i className="marquee-dot" />
                </span>
              )),
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
