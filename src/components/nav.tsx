"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { brand, navigation } from "@/config/brand";
import { TransitionLink } from "@/providers/transition-provider";
import { useCart } from "@/providers/cart-provider";
import { useLocale } from "@/providers/locale-provider";
import { gsap, motionAllowed } from "@/lib/gsap";
import { BagIcon, Logo } from "./art";
import { KaisoText } from "./kaiso-word";
import { LangSwitcher } from "./lang-switcher";

type CachedRegion = { top: number; bottom: number; tone: string };

export function Navbar() {
  const pathname = usePathname();
  const [tone, setTone] = useState("light");
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const menuTl = useRef<gsap.core.Timeline | null>(null);
  const prevOpen = useRef(false);
  const { count, setOpen: setCart } = useCart();
  const { t } = useLocale();
  const navLabels: Record<string, string> = {
    "/": t.nav.home,
    "/cardapio": t.nav.menu,
    "/rodada": t.nav.builder,
    "/sobre": t.nav.about,
    "/contato": t.nav.contact,
  };

  // Fecha o menu automaticamente se a rota mudar (ex: botão voltar do celular)
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    let lastY = Math.max(0, window.scrollY);
    let frame = 0;
    let regions: CachedRegion[] = [];
    let maxScroll = 0;

    const cacheRegions = () => {
      const sy = window.scrollY;
      const nodes = document.querySelectorAll<HTMLElement>("[data-nav]");
      const next: CachedRegion[] = [];
      for (let i = 0; i < nodes.length; i++) {
        const el = nodes[i];
        const b = el.getBoundingClientRect();
        next.push({ top: b.top + sy, bottom: b.bottom + sy, tone: el.dataset.nav ?? "dark" });
      }
      regions = next;
      maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    };

    const update = () => {
      frame = 0;
      if (regions.length === 0) cacheRegions();
      // Limita y ao intervalo real para evitar flicker no bounce do iOS Safari
      const y = Math.max(0, Math.min(window.scrollY, maxScroll || window.scrollY));
      if (y < 80) setHidden(false);
      else if (y > lastY + 12) setHidden(true);
      else if (y < lastY - 12) setHidden(false);
      lastY = y;

      const probe = y + 44;
      for (let i = 0; i < regions.length; i++) {
        const r = regions[i];
        if (r.top <= probe && r.bottom > probe) {
          setTone((prev) => (prev === r.tone ? prev : r.tone));
          break;
        }
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const onRefresh = () => {
      cacheRegions();
      update();
    };

    onRefresh();
    const t1 = setTimeout(onRefresh, 160);
    const t2 = setTimeout(onRefresh, 520);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onRefresh, { passive: true });
    window.addEventListener("koi:route-in", onRefresh);
    window.addEventListener("koi:st-refresh", onRefresh);
    window.addEventListener("kaiso:lang", onRefresh);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onRefresh);
      window.removeEventListener("koi:route-in", onRefresh);
      window.removeEventListener("koi:st-refresh", onRefresh);
      window.removeEventListener("kaiso:lang", onRefresh);
    };
  }, [pathname]);

  // Abre/fecha o menu com um "sol" que se expande (cancela timeline anterior se tocar rápido)
  useEffect(() => {
    const el = menu.current;
    if (prevOpen.current !== open) {
      prevOpen.current = open;
      window.dispatchEvent(new CustomEvent("koi:scroll-lock", { detail: open }));
    }
    if (!el) return;
    menuTl.current?.kill();

    if (!motionAllowed()) {
      el.style.visibility = open ? "visible" : "hidden";
      return;
    }
    if (open) {
      const links = el.querySelectorAll(".menu-link-text");
      const sun = el.querySelector(".menu-sun");
      const tl = gsap.timeline()
        .set(el, { visibility: "visible", willChange: "clip-path" })
        .fromTo(el, { clipPath: "circle(0% at 92% 6%)" }, { clipPath: "circle(150% at 92% 6%)", duration: 0.72, ease: "power4.inOut" })
        .set(el, { willChange: "auto" });
      if (links.length) tl.fromTo(links, { yPercent: 110 }, { yPercent: 0, stagger: 0.05, duration: 0.65, ease: "koi" }, "-=0.38");
      if (sun) tl.fromTo(sun, { scale: 0.45, opacity: 0 }, { scale: 1, opacity: 0.9, duration: 0.85, ease: "koi" }, 0.22);
      menuTl.current = tl;
    } else {
      if (document.activeElement instanceof HTMLElement && el.contains(document.activeElement)) {
        document.activeElement.blur();
      }
      if (el.style.visibility === "visible") {
        menuTl.current = gsap.timeline()
          .set(el, { willChange: "clip-path" })
          .to(el, { clipPath: "circle(0% at 92% 6%)", duration: 0.5, ease: "power3.in" })
          .set(el, { visibility: "hidden", willChange: "auto" });
      }
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      if (prevOpen.current) {
        prevOpen.current = false;
        window.dispatchEvent(new CustomEvent("koi:scroll-lock", { detail: false }));
      }
    };
  }, []);

  if (pathname === "/bio") return null;

  return (
    <>
      <header className={`nav nav-${open ? "light" : tone}${hidden && !open ? " nav-hidden" : ""}`}>
        <TransitionLink href="/" className="nav-logo" aria-label={`${brand.name} — início`} onClick={() => setOpen(false)}>
          <Logo />
        </TransitionLink>
        <nav className="nav-actions" aria-label="Principal">
          <LangSwitcher variant="nav" />
          <TransitionLink href="/cardapio" className="pill pill-shu nav-desktop" onClick={() => setOpen(false)}>{t.nav.menu}</TransitionLink>
          <button className="pill pill-ink menu-btn" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen((v) => !v)}>
            <span>{open ? t.nav.close : t.nav.openMenu}</span>
            <span className={`menu-burger${open ? " is-open" : ""}`} aria-hidden="true"><i /><i /></span>
          </button>
        </nav>
      </header>

      <button id="cart-button" className="cart-fab" onClick={() => setCart(true)} aria-label={`${t.nav.cartLabel}, ${count}`} data-cursor={t.cart.title.toLowerCase()}>
        <BagIcon />
        <span className="cart-count" key={count}>{count}</span>
      </button>

      <div ref={menu} id="site-menu" className="menu" style={{ visibility: "hidden" }} role="dialog" aria-modal="true" aria-label={t.nav.openMenu} inert={!open}>
        <div className="menu-sun" aria-hidden="true" />
        <nav className="menu-links" aria-label="Todas as páginas">
          {navigation.map((item) => (
            <TransitionLink key={item.href} href={item.href} className="menu-link" aria-current={pathname === item.href ? "page" : undefined} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
              <span className="menu-link-mask"><span className="menu-link-text"><KaisoText>{navLabels[item.href] ?? item.label}</KaisoText></span></span>
            </TransitionLink>
          ))}
        </nav>
        <div className="menu-foot">
          <LangSwitcher variant="menu" />
          <p>{t.nav.hours}</p>
          <p>{t.nav.tagline}</p>
        </div>
      </div>
    </>
  );
}
