"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/** Barra fina de progresso do scroll no topo (zero layout thrashing durante a rolagem). */
export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    let raf = 0;
    let maxScroll = 1;

    const measure = () => {
      maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    };

    const draw = () => {
      raf = 0;
      const el = bar.current;
      if (!el) return;
      const pct = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      el.style.transform = `scaleX(${pct})`;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };

    const onResize = () => {
      measure();
      onScroll();
    };

    measure();
    draw();

    const ro = new ResizeObserver(onResize);
    ro.observe(document.body);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("koi:route-in", onResize);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("koi:route-in", onResize);
    };
  }, [pathname]);

  if (pathname === "/bio") return null;

  return (
    <div className="scroll-progress" aria-hidden="true">
      <div ref={bar} className="scroll-progress-bar" />
    </div>
  );
}
