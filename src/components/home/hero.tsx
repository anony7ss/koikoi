"use client";
import { useRef } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { TransitionLink } from "@/providers/transition-provider";
import { useLocale } from "@/providers/locale-provider";
import { ArrowIcon } from "../art";
import { MacronO } from "../kaiso-word";
import { onReady } from "../motion-pref";

const accents = [
  { src: "/images/sushi/gunkan-ikura.webp", alt: "Gunkan de ikura", cls: "acc-l", depth: 36 },
  { src: "/images/sushi/hot-roll.webp", alt: "Hot roll", cls: "acc-r", depth: -32 },
];

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const { t } = useLocale();

  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const loops: gsap.core.Tween[] = [];
    let inView = true;

    const startLoops = () => {
      loops.push(
        gsap.to(q(".hero-sun"), { scale: 1.05, duration: 3.4, repeat: -1, yoyo: true, ease: "sine.inOut", paused: !inView }),
        gsap.to(q(".hero-main img"), { y: -12, rotation: 2.2, duration: 2.9, repeat: -1, yoyo: true, ease: "sine.inOut", paused: !inView }),
      );
      q(".hero-acc img").forEach((el, i) => {
        loops.push(
          gsap.to(el, { y: i % 2 ? 12 : -12, rotation: i % 2 ? 6 : -6, duration: 3 + i * 0.45, repeat: -1, yoyo: true, ease: "sine.inOut", paused: !inView }),
        );
      });
    };

    // Pausa os loops quando o Hero sai da tela para liberar 100% da GPU no restante do scroll
    ScrollTrigger.create({
      trigger: root.current,
      start: "top bottom",
      end: "bottom top",
      onEnter: () => { inView = true; loops.forEach((tw) => tw.resume()); },
      onEnterBack: () => { inView = true; loops.forEach((tw) => tw.resume()); },
      onLeave: () => { inView = false; loops.forEach((tw) => tw.pause()); },
      onLeaveBack: () => { inView = false; loops.forEach((tw) => tw.pause()); },
    });

    const intro = gsap.timeline({ paused: true, defaults: { ease: "koi" }, onComplete: startLoops });
    intro
      .fromTo(q(".hero-sun"), { scale: 0.25, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.15, ease: "expo.out" })
      .fromTo(q(".hero-ch"), { yPercent: 115, rotation: (i) => (i % 2 ? 7 : -7), opacity: 0 }, { yPercent: 0, rotation: 0, opacity: 1, stagger: 0.045, duration: 0.85 }, "-=0.95")
      .fromTo(q(".hero-main img"), { y: 95, scale: 0.76, rotation: -10, opacity: 0 }, { y: 0, scale: 1, rotation: 0, opacity: 1, duration: 1.05 }, "-=0.8")
      .fromTo(q(".hero-acc"), { scale: 0.35, opacity: 0, y: 24 }, { scale: 1, opacity: 1, y: 0, stagger: 0.12, duration: 0.85, ease: "back.out(1.4)" }, "-=0.7")
      .fromTo(q(".hero-foot > *"), { y: 24, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, duration: 0.7 }, "-=0.5");

    const off = onReady(() => intro.play());

    const mm = gsap.matchMedia();

    // Parallax suave de mouse no desktop
    mm.add("(pointer: fine)", () => {
      const layers = q<HTMLElement>("[data-depth]").map((el) => ({
        x: gsap.quickTo(el, "x", { duration: 0.9, ease: "power3.out" }),
        y: gsap.quickTo(el, "y", { duration: 0.9, ease: "power3.out" }),
        d: Number(el.dataset.depth),
      }));
      const move = (e: PointerEvent) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        layers.forEach((l) => { l.x(nx * l.d); l.y(ny * l.d); });
      };
      window.addEventListener("pointermove", move, { passive: true });
      return () => window.removeEventListener("pointermove", move);
    });

    // Scroll choreography — desktop
    mm.add("(min-width: 961px)", () => {
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.65 } })
        .to(q(".hero-word-l"), { xPercent: -16, yPercent: -10 }, 0)
        .to(q(".hero-word-r"), { xPercent: 16, yPercent: -10 }, 0)
        .to(q(".hero-sun-wrap"), { yPercent: 22, scale: 1.14 }, 0)
        .to(q(".hero-main"), { yPercent: -16, rotation: 6, scale: 1.04 }, 0)
        .to(q(".acc-l"), { yPercent: -35, rotation: -12 }, 0)
        .to(q(".acc-r"), { yPercent: 28, rotation: 12 }, 0);
    });

    // Scroll choreography — mobile (scrub: true trava 1:1 com o dedo)
    mm.add("(max-width: 960px)", () => {
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } })
        .to(q(".hero-word-l"), { xPercent: -8 }, 0)
        .to(q(".hero-word-r"), { xPercent: 8 }, 0)
        .to(q(".hero-sun-wrap"), { yPercent: 14, scale: 1.1 }, 0)
        .to(q(".hero-main"), { yPercent: -14, rotation: 5, scale: 1.05 }, 0)
        .to(q(".acc-l"), { yPercent: -24, xPercent: -10, rotation: -10 }, 0)
        .to(q(".acc-r"), { yPercent: 20, xPercent: 10, rotation: 10 }, 0);
    });

    return () => {
      off();
      loops.forEach((tw) => tw.kill());
      mm.revert();
    };
  }, { scope: root });

  return (
    <section ref={root} className="hero" data-hero data-nav="light" data-theme-color="#11100E">
      <div className="hero-stage">
        <div className="hero-sun-wrap" data-depth="-14">
          <div className="hero-sun" />
        </div>

        <h1 className="hero-title" aria-label="Sushi Kaisō — sushi por rodadas">
          <span className="hero-word hero-word-l" aria-hidden="true">
            <span className="hero-ch">K</span>
            <span className="hero-ch">A</span>
            <span className="hero-ch">I</span>
          </span>
          <span className="hero-word hero-word-r" aria-hidden="true">
            <span className="hero-ch">S</span>
            <span className="hero-ch"><MacronO /></span>
          </span>
        </h1>

        <div className="hero-main" data-depth="20">
          <Image src="/images/sushi/nigiri-salmao.webp" alt="Nigiri de salmão" width={900} height={600} loading="eager" fetchPriority="high" decoding="async" sizes="(max-width: 700px) 78vw, 38vw" />
        </div>

        {accents.map((a) => (
          <div key={a.cls} className={`hero-acc ${a.cls}`} data-depth={a.depth}>
            <Image src={a.src} alt={a.alt} width={360} height={360} loading="eager" decoding="async" sizes="(max-width: 700px) 22vw, 12vw" />
          </div>
        ))}
      </div>

      <div className="hero-foot">
        <p className="hero-lead">
          {t.hero.leadBold} <span>{t.hero.leadRest}</span>
        </p>
        <div className="hero-ctas">
          <TransitionLink href="/cardapio" className="pill pill-shu pill-big">
            {t.hero.orderNow} <ArrowIcon />
          </TransitionLink>
          <TransitionLink href="/rodada" className="pill pill-washi pill-big">
            {t.hero.buildRound}
          </TransitionLink>
        </div>
      </div>
    </section>
  );
}
