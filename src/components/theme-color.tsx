"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const DEFAULT_COLOR = "#11100E";

function getThemeColorAtY(sections: HTMLElement[], probeY: number, fallback: string): string {
  for (let i = sections.length - 1; i >= 0; i--) {
    const box = sections[i].getBoundingClientRect();
    if (box.top <= probeY && box.bottom > probeY) {
      return sections[i].dataset.themeColor || fallback;
    }
  }
  return fallback;
}

const LIGHT_THEMES = new Set(["#FFFFFF", "#F5F5F4", "#FAF6EE"]);

function isLightBg(color: string) {
  return LIGHT_THEMES.has(color.toUpperCase());
}

/** Mantém Dynamic Island, barra inferior (Liquid Glass), linha de scroll e overscroll do iOS na cor certa, com cache para 120fps. */
export default function ThemeColor() {
  const pathname = usePathname();
  const topEdgeRef = useRef<HTMLDivElement>(null);
  const bottomEdgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;
    let lastTop = "";
    let lastBottom = "";
    let lastBg = "";
    let sections: HTMLElement[] = [];
    let maxScroll = 0;
    let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');

    const refreshCache = () => {
      sections = Array.from(document.querySelectorAll<HTMLElement>("[data-theme-color]"));
      const vv = window.visualViewport;
      const vh = vv ? vv.height : window.innerHeight;
      maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);
    };

    const update = () => {
      rafId = 0;
      if (sections.length === 0) refreshCache();
      if (sections.length === 0) return;

      const firstColor = sections[0].dataset.themeColor || DEFAULT_COLOR;
      const lastColor = sections[sections.length - 1].dataset.themeColor || firstColor;

      const vv = window.visualViewport;
      const viewportHeight = vv ? vv.height : window.innerHeight;
      const offsetTop = vv ? vv.offsetTop : 0;

      const topProbeY = offsetTop + 6;
      const bottomProbeY = offsetTop + viewportHeight - 6;
      const scrollY = window.scrollY;

      const topColor = scrollY <= 2 ? firstColor : getThemeColorAtY(sections, topProbeY, firstColor);
      const bottomColor = scrollY >= maxScroll - 2 ? lastColor : getThemeColorAtY(sections, bottomProbeY, lastColor);
      const pageBg = scrollY > maxScroll * 0.5 ? bottomColor : topColor;

      if (topColor !== lastTop) {
        lastTop = topColor;
        if (!meta) {
          meta = document.createElement("meta");
          meta.name = "theme-color";
          document.head.appendChild(meta);
        }
        meta.setAttribute("content", topColor);
        if (topEdgeRef.current) topEdgeRef.current.style.backgroundColor = topColor;
        const barColor = isLightBg(topColor) ? "#11100E" : "#FFFFFF";
        document.documentElement.style.setProperty("--progress-color", barColor);
      }

      if (bottomColor !== lastBottom) {
        lastBottom = bottomColor;
        if (bottomEdgeRef.current) bottomEdgeRef.current.style.backgroundColor = bottomColor;
      }

      if (pageBg !== lastBg) {
        lastBg = pageBg;
        document.documentElement.style.backgroundColor = pageBg;
        document.body.style.backgroundColor = pageBg;
        const light = isLightBg(pageBg);
        document.documentElement.style.setProperty("--sb-track", pageBg);
        document.documentElement.style.setProperty("--sb-thumb", light ? "#11100E" : "#FFFFFF");
      }
    };

    const scheduleUpdate = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    const onResize = () => {
      refreshCache();
      scheduleUpdate();
    };

    refreshCache();
    update();
    const t1 = setTimeout(onResize, 160);
    const t2 = setTimeout(onResize, 520);

    const ro = new ResizeObserver(onResize);
    ro.observe(document.body);

    const onLang = () => requestAnimationFrame(onResize);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("koi:route-in", onResize);
    window.addEventListener("kaiso:lang", onLang);
    window.visualViewport?.addEventListener("resize", onResize, { passive: true });
    window.visualViewport?.addEventListener("scroll", scheduleUpdate, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      clearTimeout(t1);
      clearTimeout(t2);
      ro.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("koi:route-in", onResize);
      window.removeEventListener("kaiso:lang", onLang);
      window.visualViewport?.removeEventListener("resize", onResize);
      window.visualViewport?.removeEventListener("scroll", scheduleUpdate);
    };
  }, [pathname]);

  return (
    <>
      <div ref={topEdgeRef} className="safe-area-edge safe-area-edge-top" aria-hidden="true" />
      <div ref={bottomEdgeRef} className="safe-area-edge safe-area-edge-bottom" aria-hidden="true" />
    </>
  );
}
