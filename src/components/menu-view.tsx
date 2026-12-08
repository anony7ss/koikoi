"use client";
import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { categories, money, products, type Category, type Product } from "@/data/menu";
import { whatsappLink } from "@/config/brand";
import { useCart } from "@/providers/cart-provider";
import { useLocale } from "@/providers/locale-provider";
import { gsap, motionAllowed } from "@/lib/gsap";
import { ArrowIcon, PlusIcon } from "./art";
import { KaisoText } from "./kaiso-word";

type Filter = "Todas" | Category;

function MenuRow({ product }: { product: Product }) {
  const { add } = useCart();
  const { t } = useLocale();
  const copy = t.products[product.id] ?? product;

  return (
    <article className="menu-row">
      <div className="menu-row-main">
        <div className="menu-row-top">
          <h3>{copy.name}</h3>
          <span className="menu-row-pieces">{copy.pieces}</span>
          {copy.tag && <span className="menu-row-tag">{copy.tag}</span>}
        </div>
        {copy.description && <p className="menu-row-desc">{copy.description}</p>}
      </div>
      <div className="menu-row-side">
        <strong className="menu-row-price">{money(product.price)}</strong>
        <button
          type="button"
          className="menu-row-add"
          aria-label={`${t.card.grab} ${copy.name}`}
          onClick={(e) =>
            add(
              { key: product.id, name: copy.name, price: product.price, image: product.image, detail: copy.pieces },
              e.currentTarget,
            )
          }
        >
          <PlusIcon /><span>{t.card.grab}</span>
        </button>
      </div>
    </article>
  );
}

export function MenuView() {
  const [cat, setCat] = useState<Filter>("Todas");
  const [query, setQuery] = useState("");
  const container = useRef<HTMLDivElement>(null);
  const { t } = useLocale();

  const grouped = useMemo(() => {
    const q = query.trim().toLowerCase();
    const visibleCats = cat === "Todas" ? categories : [cat];
    return visibleCats
      .map((c) => {
        const items = products.filter((p) => {
          if (p.category !== c) return false;
          if (!q) return true;
          const copy = t.products[p.id] ?? p;
          return (
            copy.name.toLowerCase().includes(q) ||
            copy.description.toLowerCase().includes(q) ||
            copy.ingredients.some((i) => i.toLowerCase().includes(q)) ||
            p.name.toLowerCase().includes(q) ||
            t.menuPage.categories[c].toLowerCase().includes(q)
          );
        });
        return { category: c, items };
      })
      .filter((g) => g.items.length > 0);
  }, [cat, query, t]);

  const selectCat = (next: Filter) => {
    setCat(next);
    if (!motionAllowed() || !container.current) return;
    requestAnimationFrame(() => {
      const els = container.current?.querySelectorAll(".menu-row");
      if (els && els.length) {
        const visible = Array.from(els).slice(0, 12);
        gsap.fromTo(
          visible,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.02, duration: 0.38, ease: "koi", clearProps: "transform,opacity" },
        );
      }
    });
  };

  return (
    <section className="page-shell" data-nav="dark" data-theme-color="#FFFFFF">
      <header className="page-head">
        <h1 className="page-title" data-split>{t.menuPage.title}</h1>
        <p className="page-lead">{t.menuPage.lead}</p>
      </header>

      <div className="menu-page">
        <div className="menu-controls">
          <div className="filter-pills" role="tablist" aria-label={t.menuPage.title}>
            {(["Todas", ...categories] as Filter[]).map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={cat === c}
                className={`filter-pill${cat === c ? " is-on" : ""}`}
                onClick={() => selectCat(c)}
              >
                {c === "Todas" ? t.menuPage.all : t.menuPage.categories[c]}
              </button>
            ))}
          </div>
          <label className="search-box" htmlFor="menu-search">
            <span className="sr-only">{t.menuPage.search}</span>
            <input
              id="menu-search"
              name="q"
              type="search"
              placeholder={t.menuPage.search}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
        </div>

        {grouped.length === 0 ? (
          <div className="menu-empty">
            <p>{t.menuPage.empty} &ldquo;{query}&rdquo;.</p>
            <button type="button" className="pill pill-shu" onClick={() => { setCat("Todas"); setQuery(""); }}>
              {t.menuPage.reset}
            </button>
          </div>
        ) : (
          <div ref={container} className="menu-sections">
            {grouped.map(({ category, items }) => (
              <div key={category} className="menu-cat-block">
                <div className="menu-cat-head">
                  <h2 className="menu-cat-title">{t.menuPage.categories[category]}</h2>
                  <p className="menu-cat-note">{t.menuPage.categoryNotes[category]}</p>
                </div>

                <div className="menu-list">
                  {items.map((p) => (
                    <MenuRow key={p.id} product={p} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {!query.trim() && (cat === "Todas" || cat === "Combinados" || cat === "Bebidas") && (
          <aside className="barca-banner">
            <div className="barca-banner-copy">
              <h2><KaisoText>{t.menuPage.barca.title}</KaisoText></h2>
              <p>{t.menuPage.barca.body}</p>
              <a
                href={whatsappLink(t.menuPage.barca.waMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="pill pill-shu pill-big"
              >
                {t.menuPage.barca.cta} <ArrowIcon />
              </a>
            </div>
            <div className="barca-banner-img">
              <Image
                src="/images/sushi/barca-koikoi.webp"
                alt={t.menuPage.barca.title}
                width={1014}
                height={648}
                loading="eager"
                sizes="(max-width: 900px) 92vw, 44vw"
              />
            </div>
          </aside>
        )}
      </div>
    </section>
  );
}
