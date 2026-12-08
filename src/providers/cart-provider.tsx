"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { gsap, motionAllowed } from "@/lib/gsap";

export type CartLine = { key: string; name: string; price: number; qty: number; image?: string; detail?: string };
type AddInput = Omit<CartLine, "qty"> & { qty?: number };

type CartCtx = {
  lines: CartLine[];
  count: number;
  total: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (line: AddInput, source?: HTMLElement | null) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
};

const Ctx = createContext<CartCtx | null>(null);
const STORAGE = "koi:cart:v1";

/** Faz uma cópia da imagem (ou ponto vermelho quando sem foto) voar em arco até a sacola. */
function flyToCart(source: HTMLElement | null | undefined, image?: string) {
  const target = document.getElementById("cart-button");
  if (!target) return;
  const bump = () => {
    gsap.fromTo(target, { scale: 1.25, rotation: -12 }, { scale: 1, rotation: 0, duration: 0.7, ease: "elastic.out(1, 0.35)" });
  };
  if (!source || !motionAllowed()) { bump(); return; }
  const from = source.getBoundingClientRect();
  const to = target.getBoundingClientRect();

  let ghost: HTMLElement;
  if (image) {
    const size = Math.min(160, Math.max(70, from.width * 0.6));
    const img = document.createElement("img");
    img.src = image;
    img.alt = "";
    img.className = "fly-ghost";
    Object.assign(img.style, {
      width: `${size}px`,
      height: `${size}px`,
      left: `${from.left + from.width / 2 - size / 2}px`,
      top: `${from.top + from.height / 2 - size / 2}px`,
    });
    ghost = img;
  } else {
    const dot = document.createElement("div");
    dot.className = "fly-ghost fly-ghost-dot";
    Object.assign(dot.style, {
      width: "18px",
      height: "18px",
      left: `${from.left + from.width / 2 - 9}px`,
      top: `${from.top + from.height / 2 - 9}px`,
    });
    ghost = dot;
  }

  document.body.appendChild(ghost);
  const dx = to.left + to.width / 2 - (from.left + from.width / 2);
  const dy = to.top + to.height / 2 - (from.top + from.height / 2);
  gsap.timeline({ onComplete: () => { ghost.remove(); bump(); } })
    .to(ghost, {
      duration: 0.75,
      ease: "power2.in",
      motionPath: { path: [{ x: 0, y: 0 }, { x: dx * 0.35, y: Math.min(dy, 0) - 180 }, { x: dx, y: dy }], curviness: 1.4 },
      rotation: image ? 380 : 0,
      scale: image ? 0.22 : 0.6,
    })
    .to(ghost, { opacity: 0, duration: 0.12 }, "-=0.12");
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpenState] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (raw) setLines(JSON.parse(raw) as CartLine[]);
    } catch {}
    setHydrated(true);
  }, []);
  useEffect(() => {
    if (hydrated) try { localStorage.setItem(STORAGE, JSON.stringify(lines)); } catch {}
  }, [lines, hydrated]);

  const setOpen = useCallback((v: boolean) => {
    setOpenState(v);
    window.dispatchEvent(new CustomEvent("koi:scroll-lock", { detail: v }));
  }, []);

  const add = useCallback((line: AddInput, source?: HTMLElement | null) => {
    const qty = line.qty ?? 1;
    setLines((prev) => {
      const found = prev.find((l) => l.key === line.key);
      if (found) return prev.map((l) => (l.key === line.key ? { ...l, qty: l.qty + qty } : l));
      return [...prev, { ...line, qty }];
    });
    flyToCart(source, line.image);
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setLines((prev) => (qty <= 0 ? prev.filter((l) => l.key !== key) : prev.map((l) => (l.key === key ? { ...l, qty } : l))));
  }, []);
  const remove = useCallback((key: string) => setLines((prev) => prev.filter((l) => l.key !== key)), []);
  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<CartCtx>(() => ({
    lines, open, setOpen, add, setQty, remove, clear,
    count: lines.reduce((s, l) => s + l.qty, 0),
    total: lines.reduce((s, l) => s + l.qty * l.price, 0),
  }), [lines, open, setOpen, add, setQty, remove, clear]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart precisa do CartProvider");
  return ctx;
}
