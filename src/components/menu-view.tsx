"use client";
import { useMemo, useRef, useState } from "react";
import { categories, products, type Category } from "@/data/menu";
import { gsap, motionAllowed } from "@/lib/gsap";
import { HanafudaCard } from "./hanafuda-card";

type Filter = "Todas" | Category;

export function MenuView() {
  const [cat, setCat] = useState<Filter>("Todas");
  const [query, setQuery] = useState("");
  const grid = useRef<HTMLDivElement>(null);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (cat !== "Todas" && p.category !== cat) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.ingredients.some((i) => i.toLowerCase().includes(q))
      );
    });
  }, [cat, query]);

  const selectCat = (next: Filter) => {
    setCat(next);
    if (!motionAllowed() || !grid.current) return;
    requestAnimationFrame(() => {
      const cards = grid.current?.querySelectorAll(".hcard");
      if (cards && cards.length) {
        gsap.fromTo(cards, { y: 36, opacity: 0, scale: 0.94 }, { y: 0, opacity: 1, scale: 1, stagger: 0.045, duration: 0.55, ease: "koi" });
      }
    });
  };

  return (
    <div className="menu-page">
      <div className="menu-controls">
        <div className="filter-pills" role="tablist" aria-label="Filtrar por categoria">
          {(["Todas", ...categories] as Filter[]).map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={cat === c}
              className={`filter-pill${cat === c ? " is-on" : ""}`}
              onClick={() => selectCat(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <label className="search-box">
          <span className="sr-only">Buscar no cardápio</span>
          <input
            type="search"
            placeholder="Buscar salmão, atum, hot roll..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>

      {list.length === 0 ? (
        <div className="menu-empty">
          <p>Nenhuma carta encontrada para &ldquo;{query}&rdquo;.</p>
          <button type="button" className="pill pill-shu" onClick={() => { setCat("Todas"); setQuery(""); }}>
            Mostrar todas as cartas
          </button>
        </div>
      ) : (
        <div ref={grid} className="menu-grid">
          {list.map((p, i) => (
            <HanafudaCard key={p.id} product={p} priority={i < 4} />
          ))}
        </div>
      )}
    </div>
  );
}
