"use client";
import { useRef } from "react";
import Image from "next/image";
import { gsap, isTouchDevice, useGSAP } from "@/lib/gsap";

const CALLOUTS = [
  { title: "Gergelim tostado", text: "Branco e preto, passado na frigideira seca antes de envolver o arroz.", pos: "c1" },
  { title: "Shari morno", text: "Arroz japonês temperado no vinagre de arroz na temperatura ideal.", pos: "c2" },
  { title: "Nori crocante", text: "Alga tostada em folha inteira que preserva o estalo até a mordida.", pos: "c3" },
  { title: "Corte de salmão", text: "Lombo alto fatiado na yanagiba na hora, ao lado de cream cheese cremoso.", pos: "c4" },
];

export function Anatomy() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const rings = q<SVGCircleElement>(".ana-ring");
    rings.forEach((r) => {
      const len = r.getTotalLength();
      gsap.set(r, { strokeDasharray: len, strokeDashoffset: len });
    });

    const tl = gsap.timeline({
      scrollTrigger: { trigger: root.current, start: "top 75%", end: "bottom 75%", scrub: isTouchDevice() ? true : 0.65 },
    });
    tl.to(rings, { strokeDashoffset: 0, stagger: 0.14, ease: "none" }, 0)
      .fromTo(q(".ana-roll"), { rotation: -22, scale: 0.86 }, { rotation: 14, scale: 1.04, ease: "none" }, 0)
      .fromTo(q(".ana-card"), { y: 36, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.14, ease: "power2.out" }, 0.08);
  }, { scope: root });

  return (
    <section ref={root} className="anatomy" data-nav="light" data-theme-color="#11100E">
      <div className="anatomy-head">
        <h2 className="sec-title" data-split>Quatro camadas, <em>zero atalho.</em></h2>
      </div>

      <div className="anatomy-grid">
        <div className="anatomy-center">
          <svg className="ana-rings" viewBox="0 0 500 500" aria-hidden="true">
            <circle className="ana-ring" cx="250" cy="250" r="230" />
            <circle className="ana-ring" cx="250" cy="250" r="186" />
          </svg>
          <div className="ana-roll">
            <Image src="/images/sushi/uramaki-philadelphia.webp" alt="Uramaki Philadelphia em detalhe" width={680} height={680} sizes="(max-width: 700px) 78vw, 400px" />
          </div>
        </div>

        {CALLOUTS.map((c) => (
          <article key={c.pos} className={`ana-card ${c.pos}`}>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
