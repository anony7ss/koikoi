"use client";
import { createContext, useCallback, useContext, useEffect, useRef, type AnchorHTMLAttributes, type MouseEvent, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import NextLink from "next/link";
import { gsap, motionAllowed, scrollToTop } from "@/lib/gsap";
import { useLocale } from "@/providers/locale-provider";

type Ctx = { navigate: (href: string) => void };
const TransitionCtx = createContext<Ctx>({ navigate: () => {} });

export function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { t } = useLocale();
  const busy = useRef(false);
  const pending = useRef<string | null>(null);
  const safetyTimer = useRef<number>(0);
  const activeTl = useRef<gsap.core.Timeline | null>(null);
  const root = useRef<HTMLDivElement>(null);

  const label = (href: string) => {
    const map: Record<string, string> = {
      "/": t.nav.home,
      "/cardapio": t.nav.menu,
      "/rodada": t.nav.builder,
      "/sobre": t.nav.about,
      "/contato": t.nav.contact,
      "/bio": "@sushikaiso",
      "/termos": t.footer.terms,
      "/privacidade": t.footer.privacy,
      "/cookies": t.footer.cookies,
    };
    return { label: map[href] ?? "KAISŌ" };
  };

  const clearSafety = useCallback(() => {
    if (safetyTimer.current) {
      window.clearTimeout(safetyTimer.current);
      safetyTimer.current = 0;
    }
  }, []);

  const open = useCallback(() => {
    clearSafety();
    const el = root.current;
    if (!el) return;
    activeTl.current?.kill();
    activeTl.current = gsap.timeline({
      onComplete: () => {
        busy.current = false;
        el.dataset.state = "idle";
        window.dispatchEvent(new Event("koi:route-in"));
      },
    })
      .to(el.querySelector(".shoji-stamp"), { scale: 0.6, opacity: 0, rotation: 8, duration: 0.28, ease: "power2.in" })
      .to(el.querySelector(".shoji-left"), { xPercent: -101, duration: 0.72, ease: "koi" }, "-=0.05")
      .to(el.querySelector(".shoji-right"), { xPercent: 101, duration: 0.72, ease: "koi" }, "<");
  }, [clearSafety]);

  useEffect(() => {
    if (pending.current && pending.current.split("?")[0].split("#")[0] === pathname) {
      pending.current = null;
      scrollToTop();
      requestAnimationFrame(() => requestAnimationFrame(open));
    }
  }, [pathname, open]);

  useEffect(() => () => {
    clearSafety();
    activeTl.current?.kill();
  }, [clearSafety]);

  const navigate = useCallback((href: string) => {
    if (busy.current) return;
    const target = href.split("#")[0];
    if (target === pathname) { scrollToTop(); return; }
    const el = root.current;
    if (!motionAllowed() || !el) { router.push(href); return; }
    busy.current = true;
    pending.current = href;
    const info = label(target);
    const txt = el.querySelector(".shoji-label");
    if (txt) txt.textContent = info.label;
    el.dataset.state = "active";
    router.prefetch(href);
    clearSafety();
    activeTl.current?.kill();
    activeTl.current = gsap.timeline({ onComplete: () => router.push(href) })
      .fromTo(el.querySelector(".shoji-left"), { xPercent: -101 }, { xPercent: 0, duration: 0.55, ease: "power3.inOut" })
      .fromTo(el.querySelector(".shoji-right"), { xPercent: 101 }, { xPercent: 0, duration: 0.55, ease: "power3.inOut" }, "<")
      .fromTo(el.querySelector(".shoji-stamp"), { scale: 2.4, opacity: 0, rotation: -20 }, { scale: 1, opacity: 1, rotation: -6, duration: 0.38, ease: "stamp" }, "-=0.12");
    // Segurança: nunca deixar a tela travada caso a navegação falhe
    safetyTimer.current = window.setTimeout(() => {
      if (busy.current && pending.current) {
        pending.current = null;
        open();
      }
    }, 4500);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, router, open, clearSafety, t]);

  return (
    <TransitionCtx.Provider value={{ navigate }}>
      {children}
      <div ref={root} className="shoji" data-state="idle" aria-hidden="true">
        <div className="shoji-door shoji-left"><i /></div>
        <div className="shoji-door shoji-right"><i /></div>
        <div className="shoji-stamp">
          <span className="shoji-dot" />
          <span className="shoji-label">KAISŌ</span>
        </div>
      </div>
    </TransitionCtx.Provider>
  );
}

export const useTransition = () => useContext(TransitionCtx);

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; children: ReactNode };
export function TransitionLink({ href, onClick, children, ...rest }: LinkProps) {
  const { navigate } = useTransition();
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
    e.preventDefault();
    navigate(href);
  };
  return <NextLink href={href} onClick={handle} {...rest}>{children}</NextLink>;
}
