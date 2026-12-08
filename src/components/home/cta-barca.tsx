"use client";
import { useRef } from "react";
import Image from "next/image";
import { money, productById } from "@/data/menu";
import { useCart } from "@/providers/cart-provider";
import { TransitionLink } from "@/providers/transition-provider";
import { gsap, isTouchDevice, useGSAP } from "@/lib/gsap";
import { useMotionEnabled } from "../motion-pref";
import { ArrowIcon, PlusIcon } from "../art";

export function CtaBarca() {
  const root = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const motion = useMotionEnabled();
  const { add } = useCart();
  const barca = productById("combinado-kaiso-lovers")!;

  useGSAP(() => {
    if (!motion) return;
    const q = gsap.utils.selector(root);
    gsap.fromTo(
      q(".barca-art"),
      { y: 60, rotation: -4, scale: 0.94 },
      { y: -24, rotation: 2, scale: 1.03, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: isTouchDevice() ? true : 0.65 } },
    );
  }, { scope: root, dependencies: [motion], revertOnUpdate: true });

  return (
    <section ref={root} className="cta-barca" data-nav="light" data-theme-color="#E5392A">
      <div className="barca-copy">
        <h2 className="sec-title" data-split>A mesa inteira <em>pede mais uma.</em></h2>
        <p className="barca-desc">
          {barca.pieces} de nigiris, uramakis, hossomakis, sashimi e temaki numa barca feita na hora — {money(barca.price)}.
        </p>
        <div className="barca-actions">
          <button
            type="button"
            className="pill pill-kin pill-big"
            data-cursor="pegar"
            onClick={() => add({ key: barca.id, name: barca.name, price: barca.price, image: barca.image, detail: barca.pieces }, imgRef.current)}
          >
            <PlusIcon /> Pedir a Barca ({money(barca.price)})
          </button>
          <TransitionLink href="/rodada" className="pill pill-washi pill-big">
            Montar minha rodada <ArrowIcon />
          </TransitionLink>
        </div>
      </div>

      <div ref={imgRef} className="barca-art">
        <Image src={barca.image ?? "/images/sushi/barca-koikoi.webp"} alt={barca.name} width={1014} height={648} loading="eager" sizes="(max-width: 800px) 96vw, 54vw" />
      </div>
    </section>
  );
}
