"use client";
import { useRef } from "react";
import Image from "next/image";
import { money, productById, type Product } from "@/data/menu";
import { useCart } from "@/providers/cart-provider";
import { useLocale } from "@/providers/locale-provider";
import { gsap, useGSAP } from "@/lib/gsap";
import { PlusIcon } from "../art";

const beltIds = [
  "niguiri-salmao",
  "hot-filadelfia",
  "niguiri-camarao",
  "gunkan-salmao",
  "uramaki-alaska",
  "hosomaki-filadelfia",
  "monte-fuji",
  "temaki-filadelfia",
];
const beltItems = beltIds.map((id) => productById(id)).filter((p): p is Product & { image: string } => Boolean(p?.image));
const WAVE_PATH =
  "M 80 138 C 210 38, 330 238, 460 138 S 710 38, 840 138 S 1090 238, 1220 138 S 1470 38, 1600 138 S 1850 238, 1980 138 S 2200 54, 2320 138";

/** Esteira kaiten: pratos uniformes de cerâmica conectados por traço de tinta desenhado no scroll. */
export function Kaiten() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const activePath = useRef<SVGPathElement>(null);
  const { add } = useCart();
  const { t } = useLocale();

  useGSAP(() => {
    if (!track.current || !root.current) return;
    const mm = gsap.matchMedia();
    const path = activePath.current;

    if (path) {
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
    }

    mm.add("(min-width: 900px)", () => {
      const el = track.current!;
      const distance = () => Math.max(0, el.scrollWidth - window.innerWidth + 140);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => `+=${distance() + 260}`,
          pin: true,
          scrub: 0.75,
          invalidateOnRefresh: true,
        },
      });

      tl.to(el, { x: () => -distance(), ease: "none", duration: 1 }, 0);
      if (path) tl.to(path, { strokeDashoffset: 0, ease: "none", duration: 1 }, 0);
    });

    mm.add("(max-width: 899px)", () => {
      if (path) {
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top 82%", end: "bottom 35%", scrub: true },
        });
      }
    });

    return () => mm.revert();
  }, { scope: root });

  return (
    <section ref={root} className="kaiten" data-nav="dark" data-theme-color="#FFFFFF">
      <div className="kaiten-head">
        <h2 className="sec-title" data-split>{t.kaiten.titleA} <em>{t.kaiten.titleEm}</em></h2>
      </div>

      <div className="kaiten-stage">
        <div ref={track} className="kaiten-track">
          <svg className="kaiten-wave" viewBox="0 0 2400 276" preserveAspectRatio="none" aria-hidden="true">
            <path className="kaiten-wave-ghost" d={WAVE_PATH} />
            <path ref={activePath} className="kaiten-wave-active" d={WAVE_PATH} />
          </svg>

          {beltItems.map((p) => {
            const copy = t.products[p.id] ?? p;
            return (
              <div key={p.id} className="plate-wrap">
                <button
                  type="button"
                  className="plate"
                  aria-label={`${t.kaiten.addAria} ${copy.name} ${money(p.price)}`}
                  onClick={(e) => {
                    const imgWrap = e.currentTarget.querySelector<HTMLElement>(".plate-img");
                    add({ key: p.id, name: copy.name, price: p.price, image: p.image, detail: copy.pieces }, imgWrap);
                  }}
                >
                  <span className="plate-inner" aria-hidden="true" />
                  <div className="plate-img">
                    <Image src={p.image} alt={copy.name} width={360} height={360} loading="eager" decoding="async" sizes="(max-width: 700px) 60vw, 250px" />
                  </div>
                  <span className="plate-add" aria-hidden="true"><PlusIcon /></span>
                </button>
                <div className="plate-meta">
                  <strong>{copy.name}</strong>
                  <span>{copy.pieces} · <b>{money(p.price)}</b></span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
