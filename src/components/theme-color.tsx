"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const DEFAULT_COLOR = "#11100E";
const LIGHT_THEMES = new Set(["#FFFFFF", "#F5F5F4", "#FAF6EE"]);

type CachedSection = { top: number; bottom: number; color: string };

function isLightBg(color: string) {
  return LIGHT_THEMES.has(color.toUpperCase());
}

function colorAtDocY(sections: CachedSection[], docY: number, fallback: string): string {
  for (let i = sections.length - 1; i >= 0; i--) {
    const s = sections[i];
    if (s.top <= docY && s.bottom > docY) return s.color;
  }
  return fallback;
}

/** Mantém Dynamic Island, barra inferior (Liquid Glass) e overscroll do iOS na cor certa sem layout thrashing no scroll. */
export default function ThemeColor() {
  const pathname = usePathname();
  const topEdgeRef = useRef<HTMLDivElement>(null);
  const bottomEdgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;
    let resizeRaf = 0;
    let lastTop = "";
    let lastBottom = "";
    let lastBg = "";
    let lastDocH = 0;
    let cached: CachedSection[] = [];
    let maxScroll = 0;
    let vh = window.innerHeight;
    let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');

    const refreshCache = () => {
      const sy = window.scrollY;
      const nodes = document.querySelectorAll<HTMLElement>("[data-theme-color]");
      const next: CachedSection[] = [];
      for (let i = 0; i < nodes.length; i++) {
        const el = nodes[i];
        const rect = el.getBoundingClientRect();
        next.push({
          top: rect.top + sy,
          bottom: rect.bottom + sy,
          color: el.dataset.themeColor || DEFAULT_COLOR,
        });
      }
      cached = next;
      const vv = window.visualViewport;
      vh = vv ? vv.height : window.innerHeight;
      lastDocH = document.documentElement.scrollHeight;
      maxScroll = Math.max(0, lastDocH - vh);
    };

    const update = () => {
      rafId = 0;
      if (cached.length === 0) refreshCache();
      if (cached.length === 0) return;

      const firstColor = cached[0].color;
      const lastColor = cached[cached.length - 1].color;

      const vv = window.visualViewport;
      const viewportHeight = vv ? vv.height : vh;
      const offsetTop = vv ? vv.offsetTop : 0;
      const scrollY = window.scrollY;

      const topDocY = scrollY + offsetTop + 6;
      const bottomDocY = scrollY + offsetTop + viewportHeight - 6;

      const topColor = scrollY <= 2 ? firstColor : colorAtDocY(cached, topDocY, firstColor);
      const bottomColor = scrollY >= maxScroll - 2 ? lastColor : colorAtDocY(cached, bottomDocY, lastColor);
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
      if (resizeRaf) return;
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = 0;
        refreshCache();
        update();
      });
    };

    const onBodyResize = () => {
      const h = document.documentElement.scrollHeight;
      if (Math.abs(h - lastDocH) < 2) return;
      onResize();
    };

    refreshCache();
    update();
    const t1 = setTimeout(onResize, 180);
    const t2 = setTimeout(onResize, 560);

    const ro = new ResizeObserver(onBodyResize);
    ro.observe(document.body);

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("koi:route-in", onResize);
    window.addEventListener("koi:st-refresh", onResize);
    window.addEventListener("kaiso:lang", onResize);
    window.visualViewport?.addEventListener("resize", onResize, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      clearTimeout(t1);
      clearTimeout(t2);
      ro.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("koi:route-in", onResize);
      window.removeEventListener("koi:st-refresh", onResize);
      window.removeEventListener("kaiso:lang", onResize);
      window.visualViewport?.removeEventListener("resize", onResize);
    };
  }, [pathname]);

  return (
    <>
      <div ref={topEdgeRef} className="safe-area-edge safe-area-edge-top" aria-hidden="true" />
      <div ref={bottomEdgeRef} className="safe-area-edge safe-area-edge-bottom" aria-hidden="true" />
    </>
  );
}
