"use client";
import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, SplitText, isTouchDevice, setLenis } from "@/lib/gsap";
import { useLocale } from "@/providers/locale-provider";
import { onReady } from "./motion-pref";

/**
 * Lenis (desktop) + trava de scroll ref-counted no mobile + animações declarativas otimizadas em GPU:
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
      let lockCount = 0;
      import("lenis").then(({ default: Lenis }) => {
        if (!alive) return;
        const lenis = new Lenis({ duration: 1.08, smoothWheel: true, autoRaf: false, anchors: true });
        const tick = (t: number) => { if (!document.hidden) lenis.raf(t * 1000); };
        const lock = (e: Event) => {
          const on = Boolean((e as CustomEvent<boolean>).detail);
          lockCount = Math.max(0, lockCount + (on ? 1 : -1));
          if (lockCount > 0) lenis.stop();
          else lenis.start();
        };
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

    // No celular, trava scroll de fundo com contador para evitar destravar/travar errado entre overlays
    mm.add("(pointer: coarse)", () => {
      let lockCount = 0;
      const applyLock = (locked: boolean) => {
        const val = locked ? "hidden" : "";
        document.documentElement.style.overflow = val;
        document.body.style.overflow = val;
        document.documentElement.style.overscrollBehavior = locked ? "none" : "";
      };
      const lock = (e: Event) => {
        const on = Boolean((e as CustomEvent<boolean>).detail);
        lockCount = Math.max(0, lockCount + (on ? 1 : -1));
        applyLock(lockCount > 0);
      };
      window.addEventListener("koi:scroll-lock", lock);
      return () => {
        window.removeEventListener("koi:scroll-lock", lock);
        applyLock(false);
      };
    });

    const notifyRefresh = () => {
      ScrollTrigger.refresh();
      window.dispatchEvent(new Event("koi:st-refresh"));
    };

    // Só recalcula ScrollTrigger quando a largura muda (ignora retração da barra do Safari)
    let lastW = window.innerWidth;
    let resizeTimer = 0;
    let orientTimer = 0;
    const onResize = () => {
      if (window.innerWidth === lastW) return;
      lastW = window.innerWidth;
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(notifyRefresh, 180);
    };
    const onOrientation = () => {
      window.clearTimeout(orientTimer);
      orientTimer = window.setTimeout(notifyRefresh, 280);
    };

    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("orientationchange", onOrientation, { passive: true });

    return () => {
      window.clearTimeout(resizeTimer);
      window.clearTimeout(orientTimer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onOrientation);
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
            y: touch ? 30 : 48,
            opacity: 0,
            duration: touch ? 0.65 : 0.85,
            ease: "koi",
            clearProps: "transform",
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
                yPercent: 115,
                rotation: (i) => (i % 2 ? 7 : -7),
                duration: touch ? 0.7 : 0.85,
                ease: "koi",
                stagger: touch ? 0.018 : 0.025,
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
            {
              opacity: 1,
              stagger: 0.08,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top 84%", end: "bottom 48%", scrub: touch ? true : 0.5 },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const amt = Number(el.dataset.parallax) || 50;
          gsap.fromTo(
            el,
            { y: touch ? amt * 0.6 : amt },
            { y: touch ? -amt * 0.6 : -amt, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(100% 0% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: touch ? 0.9 : 1.15,
              ease: "power4.inOut",
              clearProps: "clipPath",
              scrollTrigger: { trigger: el, start: "top 90%", once: true },
            },
          );
          const img = el.querySelector("img");
          if (img) {
            gsap.fromTo(
              img,
              { scale: touch ? 1.12 : 1.22 },
              {
                scale: 1,
                duration: touch ? 1.05 : 1.35,
                ease: "power3.out",
                clearProps: "transform",
                scrollTrigger: { trigger: el, start: "top 90%", once: true },
              },
            );
          }
        });

        gsap.utils.toArray<SVGPathElement>("[data-draw]").forEach((p) => {
          const len = p.getTotalLength();
          gsap.fromTo(
            p,
            { strokeDasharray: len, strokeDashoffset: len },
            { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut", scrollTrigger: { trigger: p, start: "top 88%", once: true } },
          );
        });
      });
      ScrollTrigger.refresh();
      window.dispatchEvent(new Event("koi:st-refresh"));
    });

    const refresh = () => {
      ScrollTrigger.refresh();
      window.dispatchEvent(new Event("koi:st-refresh"));
    };
    window.addEventListener("load", refresh);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("load", refresh);
      ctx?.revert();
    };
  }, [pathname, locale]);

  return <div key={locale} className="locale-stage">{children}</div>;
}
