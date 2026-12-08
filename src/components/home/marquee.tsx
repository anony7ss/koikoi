"use client";
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useLocale } from "@/providers/locale-provider";
import { KaisoText } from "../kaiso-word";

/** Faixa infinita com 6 ciclos totais, pausa fora da tela e retorno suave à velocidade normal. */
export function Marquee() {
  const root = useRef<HTMLDivElement>(null);
  const { t, locale } = useLocale();

  useGSAP(() => {
    const track = root.current?.querySelector(".marquee-track");
    if (!track) return;
    const tween = gsap.fromTo(track, { xPercent: 0 }, { xPercent: -50, duration: 54, repeat: -1, ease: "none" });
    const speedTo = gsap.quickTo(tween, "timeScale", { duration: 0.4, ease: "power2.out" });
    let idleTimer = 0;

    ScrollTrigger.create({
      trigger: root.current,
      start: "top bottom",
      end: "bottom top",
      onEnter: () => tween.resume(),
      onEnterBack: () => tween.resume(),
      onLeave: () => tween.pause(),
      onLeaveBack: () => tween.pause(),
      onUpdate(self) {
        const v = Math.min(3, Math.abs(self.getVelocity()) / 460);
        speedTo(1 + v);
        window.clearTimeout(idleTimer);
        idleTimer = window.setTimeout(() => speedTo(1), 120);
      },
    });

    return () => {
      window.clearTimeout(idleTimer);
    };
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
