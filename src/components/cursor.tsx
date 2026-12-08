"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/** Cursor personalizado em forma de hashi: abre em elementos clicáveis e pinça no clique. */
export function HashiCursor() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;

    const a = el.querySelector(".hashi-a");
    const b = el.querySelector(".hashi-b");
    const pair = el.querySelector(".hashi-pair");
    const label = el.querySelector<HTMLElement>(".hashi-label");

    gsap.set(pair, { rotation: 34 });
    const xTo = gsap.quickTo(el, "x", { duration: 0.14, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.14, ease: "power3.out" });
    const tilt = gsap.quickTo(pair, "rotation", { duration: 0.45, ease: "power3.out" });

    let lastX = 0;
    let hovering = false;
    let visible = false;

    const setOpen = (deg: number) => {
      gsap.to(a, { rotation: -deg, duration: 0.3, ease: "back.out(2)" });
      gsap.to(b, { rotation: deg, duration: 0.3, ease: "back.out(2)" });
    };

    const move = (e: PointerEvent) => {
      if (!visible) {
        visible = true;
        document.documentElement.classList.add("has-hashi");
        gsap.set(el, { x: e.clientX, y: e.clientY, opacity: 1 });
      }
      xTo(e.clientX);
      yTo(e.clientY);
      tilt(34 + gsap.utils.clamp(-16, 16, (e.clientX - lastX) * 1.2));
      lastX = e.clientX;

      const target = e.target as HTMLElement | null;
      const t = target?.closest<HTMLElement>("a, button, [data-cursor], label, select, summary");
      const text = target?.closest("input, textarea");
      const region = target?.closest<HTMLElement>("[data-nav], .menu, .drawer-card, .hcard-back");
      const onDark = Boolean(
        region &&
          (region.classList.contains("menu") ||
            region.classList.contains("hcard-back") ||
            region.dataset.nav === "light"),
      );
      el.classList.toggle("is-on-dark", onDark);
      el.classList.toggle("is-text", Boolean(text));

      if (Boolean(t) !== hovering) {
        hovering = Boolean(t);
        setOpen(hovering ? 10 : 3);
        el.classList.toggle("is-hover", hovering);
      }
      if (label) label.textContent = t?.dataset.cursor ?? "";
    };

    const down = () => setOpen(-0.5);
    const up = () => setOpen(hovering ? 10 : 3);
    const leave = () => gsap.to(el, { opacity: 0, duration: 0.18 });
    const enter = () => { if (visible) gsap.to(el, { opacity: 1, duration: 0.18 }); };

    setOpen(3);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.addEventListener("mouseleave", leave);
    document.addEventListener("mouseenter", enter);

    return () => {
      document.documentElement.classList.remove("has-hashi");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.removeEventListener("mouseleave", leave);
      document.removeEventListener("mouseenter", enter);
    };
  }, []);

  return (
    <div ref={root} className="hashi" aria-hidden="true">
      <div className="hashi-pair">
        <i className="hashi-stick hashi-a" />
        <i className="hashi-stick hashi-b" />
      </div>
      <span className="hashi-dot" />
      <span className="hashi-label" />
    </div>
  );
}
