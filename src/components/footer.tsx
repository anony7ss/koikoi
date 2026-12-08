"use client";
import { useRef } from "react";
import { usePathname } from "next/navigation";
import { brand, navigation } from "@/config/brand";
import { TransitionLink } from "@/providers/transition-provider";
import { useLocale } from "@/providers/locale-provider";
import { gsap, useGSAP } from "@/lib/gsap";
import { MacronO } from "./kaiso-word";

export function Footer() {
  const pathname = usePathname();
  const root = useRef<HTMLElement>(null);
  const { t } = useLocale();

  const navLabels: Record<string, string> = {
    "/": t.nav.home,
    "/cardapio": t.nav.menu,
    "/rodada": t.nav.builder,
    "/sobre": t.nav.about,
    "/contato": t.nav.contact,
  };

  useGSAP(() => {
    if (pathname === "/bio") return;
    gsap.from(".foot-word span", {
      yPercent: 100, stagger: 0.05, duration: 0.9, ease: "koi",
      scrollTrigger: { trigger: ".foot-word", start: "top 95%", once: true },
    });
  }, { scope: root, dependencies: [pathname] });

  if (pathname === "/bio") return null;

  return (
    <footer ref={root} className="foot" data-nav="light" data-theme-color="#11100E">
      <div className="foot-top">
        <div className="foot-call">
          <h2 className="foot-title">{t.footer.titleA} <em>{t.footer.titleEm}</em></h2>
          <TransitionLink href="/cardapio" className="pill pill-shu pill-big">{t.footer.cta}</TransitionLink>
        </div>
        <nav className="foot-nav" aria-label="Footer">
          {navigation.map((n) => (
            <TransitionLink key={n.href} href={n.href}>{navLabels[n.href] ?? n.label}</TransitionLink>
          ))}
        </nav>
        <div className="foot-info">
          <p><strong>{t.footer.hours}</strong>{t.nav.hours}</p>
          {brand.address && <p><strong>{t.footer.address}</strong>{brand.address}</p>}
          {brand.instagram && <p><a href={brand.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></p>}
        </div>
      </div>

      <div className="foot-word" aria-label={brand.name}>
        <span aria-hidden="true">K</span>
        <span aria-hidden="true">A</span>
        <span aria-hidden="true">I</span>
        <span aria-hidden="true">S</span>
        <span aria-hidden="true"><MacronO /></span>
      </div>

      <div className="foot-bottom">
        <span>© {new Date().getFullYear()} {brand.name}</span>
        <nav className="foot-legal" aria-label="Legal">
          <TransitionLink href="/termos">{t.footer.terms}</TransitionLink>
          <TransitionLink href="/privacidade">{t.footer.privacy}</TransitionLink>
          <TransitionLink href="/cookies">{t.footer.cookies}</TransitionLink>
        </nav>
      </div>
    </footer>
  );
}
