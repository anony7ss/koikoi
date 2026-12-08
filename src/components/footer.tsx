"use client";
import { useRef } from "react";
import { brand, navigation } from "@/config/brand";
import { TransitionLink } from "@/providers/transition-provider";
import { gsap, useGSAP } from "@/lib/gsap";

export function Footer() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.from(".foot-word span", {
      yPercent: 100, stagger: 0.05, duration: 0.9, ease: "koi",
      scrollTrigger: { trigger: ".foot-word", start: "top 95%", once: true },
    });
  }, { scope: root });

  return (
    <footer ref={root} className="foot" data-nav="light" data-theme-color="#11100E">
      <div className="foot-top">
        <div className="foot-call">
          <h2 className="foot-title">Mais uma <em>rodada?</em></h2>
          <TransitionLink href="/cardapio" className="pill pill-shu pill-big">Abrir o cardápio</TransitionLink>
        </div>
        <nav className="foot-nav" aria-label="Rodapé">
          {navigation.map((n) => (
            <TransitionLink key={n.href} href={n.href}>{n.label}</TransitionLink>
          ))}
        </nav>
        <div className="foot-info">
          <p><strong>Horário</strong>{brand.hours}</p>
          {brand.address && <p><strong>Endereço</strong>{brand.address}</p>}
          {brand.instagram && <p><a href={brand.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></p>}
        </div>
      </div>

      <div className="foot-word" aria-label={brand.name}>
        {"KOIKOI".split("").map((c, i) => <span key={i} aria-hidden="true">{c}</span>)}
      </div>

      <div className="foot-bottom">
        <span>© {new Date().getFullYear()} {brand.name}</span>
        <nav className="foot-legal" aria-label="Documentos legais">
          <TransitionLink href="/termos">Termos</TransitionLink>
          <TransitionLink href="/privacidade">Privacidade</TransitionLink>
          <TransitionLink href="/cookies">Cookies</TransitionLink>
        </nav>
      </div>
    </footer>
  );
}
