"use client";
import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, SplitText, isTouchDevice, setLenis } from "@/lib/gsap";
import { useLocale } from "@/providers/locale-provider";
import { onReady } from "./motion-pref";

/**
 * Lenis (desktop) + trava de scroll no mobile + animações declarativas otimizadas em GPU:
 *  [data-reveal]       sobe e aparece
 *  [data-split]        letras caem como carimbo (hero espera o preloader)
 *  [data-words]        palavras acendem conforme o scroll (scrub)
 *  [data-parallax]     deslocamento vertical (valor = intensidade)
 *  [data-clip]         foto revelada por cortina
 *  [data-draw]         path SVG desenhado
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { locale } = useLocale();

  useEffect(() => {
    const mm = gsap.matchMedia();
    let destroy: (() => void) | undefined;

    mm.add("(pointer: fine)", () => {
      let alive = true;
      import("lenis").then(({ default: Lenis }) => {
        if (!alive) return;
        const lenis = new Lenis({ duration: 1.12, smoothWheel: true, autoRaf: false, anchors: true });
        const tick = (t: number) => { if (!document.hidden) lenis.raf(t * 1000); };
        const lock = (e: Event) => ((e as CustomEvent<boolean>).detail ? lenis.stop() : lenis.start());
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(tick);
        window.addEventListener("koi:scroll-lock", lock);
        setLenis(lenis);
        destroy = () => {
          gsap.ticker.remove(tick);
          window.removeEventListener("koi:scroll-lock", lock);
          lenis.destroy();
          setLenis(null);
        };
      });
      return () => { alive = false; destroy?.(); };
    });

    // No celular, trava scroll de fundo apenas quando menu/sacola/preloader estão abertos
    mm.add("(pointer: coarse)", () => {
      const lock = (e: Event) => {
        const locked = Boolean((e as CustomEvent<boolean>).detail);
        document.documentElement.style.overflow = locked ? "hidden" : "";
      };
      window.addEventListener("koi:scroll-lock", lock);
      return () => {
        window.removeEventListener("koi:scroll-lock", lock);
        document.documentElement.style.overflow = "";
      };
    });

    // Só recalcula ScrollTrigger quando a largura muda (ignora retração da barra do Safari)
    let lastW = window.innerWidth;
    let resizeTimer = 0;
    const onResize = () => {
      if (window.innerWidth === lastW) return;
      lastW = window.innerWidth;
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => ScrollTrigger.refresh(), 180);
    };
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("orientationchange", () => window.setTimeout(() => ScrollTrigger.refresh(), 260), { passive: true });

    return () => {
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      mm.revert();
    };
  }, []);

  useEffect(() => {
    let ctx: gsap.Context | undefined;
    const touch = isTouchDevice();

    const raf = requestAnimationFrame(() => {
      ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el, {
            y: 48, opacity: 0, duration: 0.85, ease: "koi", clearProps: "transform",
            delay: Number(el.dataset.reveal) || 0,
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
          const hero = el.closest("[data-hero]");
          SplitText.create(el, {
            type: "lines,chars",
            mask: "lines",
            autoSplit: true,
            onSplit(self) {
              self.masks?.forEach((m) => {
                const mask = m as HTMLElement;
                mask.style.paddingBottom = "0.14em";
                mask.style.marginBottom = "-0.14em";
                mask.style.paddingTop = "0.08em";
                mask.style.marginTop = "-0.08em";
              });
              const tween = gsap.from(self.chars, {
                yPercent: 115, rotation: (i) => (i % 2 ? 7 : -7), duration: 0.85, ease: "koi", stagger: 0.025,
                ...(hero ? {} : { clearProps: "transform" }),
                paused: Boolean(hero),
                onComplete: () => {
                  self.masks?.forEach((m) => { (m as HTMLElement).style.overflow = "visible"; });
                },
                ...(hero ? {} : { scrollTrigger: { trigger: el, start: "top 90%", once: true } }),
              });
              if (hero) onReady(() => tween.play());
              return tween;
            },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-words]").forEach((el) => {
          const split = SplitText.create(el, { type: "words" });
          gsap.fromTo(
            split.words,
            { opacity: 0.16 },
            { opacity: 1, stagger: 0.08, ease: "none", scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 46%", scrub: touch ? true : 0.5 } },
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const amt = Number(el.dataset.parallax) || 50;
          gsap.fromTo(el, { y: amt }, { y: -amt, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
        });

        gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.15, ease: "power4.inOut", clearProps: "clipPath", scrollTrigger: { trigger: el, start: "top 88%", once: true } },
          );
          const img = el.querySelector("img");
          if (img) {
            gsap.fromTo(
              img,
              { scale: 1.24 },
              { scale: 1, duration: 1.4, ease: "power3.out", clearProps: "transform", scrollTrigger: { trigger: el, start: "top 88%", once: true } },
            );
          }
        });

        gsap.utils.toArray<SVGPathElement>("[data-draw]").forEach((p) => {
          const len = p.getTotalLength();
          gsap.fromTo(p, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut", scrollTrigger: { trigger: p, start: "top 88%", once: true } });
        });
      });
      ScrollTrigger.refresh();
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("load", refresh); ctx?.revert(); };
  }, [pathname, locale]);

  return <div key={locale} className="locale-stage">{children}</div>;
}
