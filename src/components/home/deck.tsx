"use client";
import { useRef } from "react";
import { productById, type Product } from "@/data/menu";
import { gsap, useGSAP } from "@/lib/gsap";
import { TransitionLink } from "@/providers/transition-provider";
import { useLocale } from "@/providers/locale-provider";
import { HanafudaCard } from "../hanafuda-card";
import { ArrowIcon } from "../art";
import { KaisoText } from "../kaiso-word";

const featuredIds = ["combinado-kaiso-lovers", "hot-filadelfia", "niguiri-salmao", "temaki-filadelfia"];
const featured = featuredIds.map((id) => productById(id)).filter((p): p is Product => Boolean(p));

export function Deck() {
  const root = useRef<HTMLElement>(null);
  const { t } = useLocale();

  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.fromTo(
      q(".deck-slot"),
      { y: 70, opacity: 0 },
      {
        y: 0, opacity: 1,
        stagger: 0.09, duration: 0.85, ease: "koi",
        scrollTrigger: { trigger: ".deck-grid", start: "top 84%", once: true },
      },
    );
  }, { scope: root });

  return (
    <section ref={root} className="deck" data-nav="dark" data-theme-color="#FFFFFF">
      <div className="deck-head">
        <h2 className="sec-title" data-reveal>
          {t.deck.titleA} <em><KaisoText>{t.deck.titleEm}</KaisoText></em>
        </h2>
        <TransitionLink href="/cardapio" className="text-link">{t.deck.viewAll} <ArrowIcon /></TransitionLink>
      </div>

      <div className="deck-grid">
        {featured.map((p) => (
          <div key={p.id} className="deck-slot">
            <HanafudaCard product={p} />
          </div>
        ))}
      </div>
    </section>
  );
}
