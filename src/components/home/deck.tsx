"use client";
import { useRef } from "react";
import { products } from "@/data/menu";
import { gsap, useGSAP } from "@/lib/gsap";
import { TransitionLink } from "@/providers/transition-provider";
import { HanafudaCard } from "../hanafuda-card";
import { useMotionEnabled } from "../motion-pref";
import { ArrowIcon } from "../art";

const featured = [products[0], products[3], products[5], products[6]];

export function Deck() {
  const root = useRef<HTMLElement>(null);
  const motion = useMotionEnabled();

  useGSAP(() => {
    if (!motion) return;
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
  }, { scope: root, dependencies: [motion], revertOnUpdate: true });

  return (
    <section ref={root} className="deck" data-nav="dark" data-theme-color="#FFFFFF">
      <div className="deck-head">
        <h2 className="sec-title" data-split>Escolha sua <em>próxima carta.</em></h2>
        <TransitionLink href="/cardapio" className="text-link">Ver cardápio completo <ArrowIcon /></TransitionLink>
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
