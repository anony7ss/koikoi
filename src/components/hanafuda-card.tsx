"use client";
import { useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { money, plateColors, type Product } from "@/data/menu";
import { useCart } from "@/providers/cart-provider";
import { useLocale } from "@/providers/locale-provider";
import { FlipIcon, KaisoMark, PlusIcon } from "./art";
import { KaisoText } from "./kaiso-word";

/** Carta minimalista com flip 3D para ingredientes e adição animada ao pedido. */
export function HanafudaCard({ product, className = "", style }: { product: Product; className?: string; style?: CSSProperties; priority?: boolean }) {
  const [flipped, setFlipped] = useState(false);
  const img = useRef<HTMLDivElement>(null);
  const { add } = useCart();
  const { t } = useLocale();
  const copy = t.products[product.id] ?? product;
  const catLabel = t.menuPage.categories[product.category];
  const addToCart = () => add({ key: product.id, name: copy.name, price: product.price, image: product.image, detail: copy.pieces }, img.current);

  return (
    <article
      className={`hcard ${flipped ? "is-flipped" : ""} ${className}`}
      style={{ ...style, "--plate": plateColors[product.plate] } as CSSProperties}
    >
      <div className="hcard-inner">
        <div className="hcard-face hcard-front">
          <div className="hcard-top">
            <span className="hcard-cat">{catLabel}</span>
            {copy.tag && <span className="hcard-tag">{copy.tag}</span>}
          </div>
          <div className="hcard-photo" ref={img}>
            {product.image ? (
              <Image src={product.image} alt={copy.name} width={520} height={520} loading="eager" decoding="async" sizes="(max-width: 700px) 70vw, 300px" />
            ) : (
              <KaisoMark className="hcard-mark" />
            )}
          </div>
          <div className="hcard-label">
            <h3>{copy.name}</h3>
            <p>{copy.pieces} · <b>{money(product.price)}</b></p>
          </div>
        </div>

        <div className="hcard-face hcard-back">
          <div>
            <span className="hcard-back-cat">{catLabel}</span>
            <h3><KaisoText>{copy.name}</KaisoText></h3>
            <p className="hcard-desc">{copy.description}</p>
          </div>
          <ul>{copy.ingredients.map((i) => <li key={i}>{i}</li>)}</ul>
          <p className="hcard-price">{money(product.price)} <small>{copy.pieces}</small></p>
        </div>
      </div>

      <div className="hcard-actions">
        <button
          type="button"
          className="hcard-flip"
          onClick={() => setFlipped((v) => !v)}
          aria-pressed={flipped}
          aria-label={`${flipped ? t.card.flipFront : t.card.flipBack}: ${copy.name}`}
        >
          <FlipIcon />
        </button>
        <button
          type="button"
          className="hcard-add"
          onClick={addToCart}
          aria-label={`${t.card.grab} ${copy.name}`}
        >
          <PlusIcon /><span>{t.card.grab}</span>
        </button>
      </div>
    </article>
  );
}
