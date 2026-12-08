"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "@/lib/gsap";
import { translations, type Locale } from "@/i18n/translations";
import { MacronO } from "./kaiso-word";

const IMAGES = [
  "/images/sushi/nigiri-salmao.webp",
  "/images/sushi/nigiri-atum.webp",
  "/images/sushi/gunkan-ikura.webp",
  "/images/sushi/uramaki-philadelphia.webp",
  "/images/sushi/hot-roll.webp",
];

function savedLabels(): string[] {
  try {
    const saved = localStorage.getItem("kaiso:lang:v1") as Locale | null;
    if (saved && translations[saved]) return translations[saved].preloader;
  } catch {}
  return translations.pt.preloader;
}

export function Preloader() {
  const pathname = usePathname();
  const root = useRef<HTMLDivElement>(null);
  const skip = pathname === "/bio";
  const [done, setDone] = useState(skip);

  useEffect(() => {
    const el = root.current;
    const finish = () => {
      document.documentElement.dataset.preloader = "done";
      window.dispatchEvent(new Event("koi:ready"));
    };
    if (skip || done || !el) return finish();

    let locked = true;
    const unlock = () => {
      if (!locked) return;
      locked = false;
      window.dispatchEvent(new CustomEvent("koi:scroll-lock", { detail: false }));
    };
    window.dispatchEvent(new CustomEvent("koi:scroll-lock", { detail: true }));

    const labels = savedLabels();
    const pctEl = el.querySelector<HTMLElement>(".pre-pct");
    const stepEl = el.querySelector<HTMLElement>(".pre-step");
    const pieces = Array.from(el.querySelectorAll<HTMLElement>(".pre-piece"));
    const state = { v: 0 };
    let lastIdx = -1;
    let lastPct = -1;

    const showPiece = (idx: number) => {
      if (idx === lastIdx || !pieces[idx]) return;
      if (lastIdx >= 0 && pieces[lastIdx]) {
        gsap.to(pieces[lastIdx], { y: -26, scale: 0.72, opacity: 0, rotation: 10, duration: 0.22, ease: "power2.in", overwrite: true });
      }
      lastIdx = idx;
      if (stepEl) stepEl.textContent = labels[idx] ?? labels[0];
      gsap.fromTo(
        pieces[idx],
        { y: 34, scale: 0.72, opacity: 0, rotation: -12 },
        { y: 0, scale: 1, opacity: 1, rotation: 0, duration: 0.34, ease: "back.out(1.6)", overwrite: true },
      );
    };

    const tl = gsap.timeline({
      defaults: { ease: "koi" },
      onComplete: () => {
        unlock();
        setDone(true);
      },
    });

    tl.fromTo(".pre-orb", { scale: 0.2, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: "expo.out" })
      .fromTo(".pre-brand-word span", { yPercent: 110 }, { yPercent: 0, stagger: 0.04, duration: 0.55 }, "<0.05")
      .to(
        state,
        {
          v: 100,
          duration: 1.55,
          ease: "power2.inOut",
          onStart: () => showPiece(0),
          onUpdate: () => {
            const v = Math.round(state.v);
            if (v !== lastPct) {
              lastPct = v;
              if (pctEl) pctEl.textContent = `${String(v).padStart(2, "0")}%`;
            }
            const idx = Math.min(IMAGES.length - 1, Math.floor((state.v / 100) * IMAGES.length));
            showPiece(idx);
          },
        },
        "<0.08",
      )
      .to(".pre-bar-fill", { scaleX: 1, duration: 1.55, ease: "power2.inOut" }, "<")
      // Corte de lâmina horizontal antes de abrir a tela em cima e embaixo
      .to(".pre-center, .pre-hud", { opacity: 0, scale: 0.94, duration: 0.24, ease: "power2.in" }, "+=0.08")
      .fromTo(".pre-slice", { scaleX: 0, opacity: 1 }, { scaleX: 1, duration: 0.28, ease: "expo.out" }, "-=0.05")
      .to(".pre-slice", { opacity: 0, duration: 0.22 }, "+=0.04")
      .add(finish, "<")
      .to(".pre-top", { yPercent: -102, duration: 0.85, ease: "power4.inOut" }, "<")
      .to(".pre-bot", { yPercent: 102, duration: 0.85, ease: "power4.inOut" }, "<");

    return () => {
      tl.kill();
      unlock();
    };
  }, [skip, done]);

  if (skip || done) return null;

  return (
    <div ref={root} className="preloader" aria-hidden="true">
      <div className="pre-curtain pre-top" />
      <div className="pre-curtain pre-bot" />
      <div className="pre-slice" />

      <div className="pre-center">
        <div className="pre-reel">
          <div className="pre-orb" />
          {IMAGES.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={src} src={src} alt="" width={220} height={220} className="pre-piece" loading="eager" decoding="async" data-idx={i} />
          ))}
        </div>
        <div className="pre-brand-word">
          <span>K</span><span>A</span><span>I</span><span>S</span><span><MacronO /></span>
        </div>
      </div>

      <div className="pre-hud">
        <span className="pre-step">{translations.pt.preloader[0]}</span>
        <span className="pre-pct">00%</span>
        <div className="pre-bar"><i className="pre-bar-fill" /></div>
      </div>
    </div>
  );
}
