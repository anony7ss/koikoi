"use client";
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useMotionEnabled } from "../motion-pref";

const ITEMS = [
  "KOI KOI",
  "SUSHI POR RODADAS",
  "CORTE NA HORA",
  "ARROZ MORNO",
  "MAIS UMA RODADA?",
];

export function Marquee() {
  const root = useRef<HTMLDivElement>(null);
  const motion = useMotionEnabled();

  useGSAP(() => {
    if (!motion) return;
    const track = root.current?.querySelector(".marquee-track");
    if (!track) return;
    const tween = gsap.to(track, { xPercent: -50, duration: 26, repeat: -1, ease: "none" });
    ScrollTrigger.create({
      trigger: root.current,
      start: "top bottom",
      end: "bottom top",
      onUpdate(self) {
        const v = Math.min(3.5, Math.abs(self.getVelocity()) / 420);
        gsap.to(tween, { timeScale: 1 + v, duration: 0.35, overwrite: true });
      },
    });
  }, { scope: root, dependencies: [motion], revertOnUpdate: true });

  return (
    <div ref={root} className="marquee" data-nav="light" data-theme-color="#E5392A" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((dup) => (
          <div key={dup} className="marquee-group">
            {ITEMS.map((text, i) => (
              <span key={`${dup}-${i}`} className="marquee-item">
                {text}
                <i className="marquee-dot" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
