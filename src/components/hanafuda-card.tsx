"use client";
import { useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { money, plateColors, type Product } from "@/data/menu";
import { useCart } from "@/providers/cart-provider";
import { FlipIcon, PlusIcon } from "./art";

/** Carta minimalista com flip 3D para ingredientes e adição animada ao pedido. */
export function HanafudaCard({ product, className = "", style, priority = false }: { product: Product; className?: string; style?: CSSProperties; priority?: boolean }) {
  const [flipped, setFlipped] = useState(false);
  const img = useRef<HTMLDivElement>(null);
  const { add } = useCart();
  const addToCart = () => add({ key: product.id, name: product.name, price: product.price, image: product.image, detail: product.pieces }, img.current);

  return (
    <article
      className={`hcard ${flipped ? "is-flipped" : ""} ${className}`}
      style={{ ...style, "--plate": plateColors[product.plate] } as CSSProperties}
    >
      <div className="hcard-inner">
        <div className="hcard-face hcard-front">
          <div className="hcard-top">
            <span className="hcard-cat">{product.category}</span>
            {product.tag && <span className="hcard-tag">{product.tag}</span>}
          </div>
          <div className="hcard-photo" ref={img}>
            <Image src={product.image} alt={product.name} width={520} height={520} sizes="(max-width: 700px) 70vw, 300px" preload={priority} />
          </div>
          <div className="hcard-label">
            <h3>{product.name}</h3>
            <p>{product.pieces} · <b>{money(product.price)}</b></p>
          </div>
        </div>

        <div className="hcard-face hcard-back">
          <div>
            <span className="hcard-back-cat">{product.category}</span>
            <h3>{product.name}</h3>
            <p className="hcard-desc">{product.description}</p>
          </div>
          <ul>{product.ingredients.map((i) => <li key={i}>{i}</li>)}</ul>
          <p className="hcard-price">{money(product.price)} <small>{product.pieces}</small></p>
        </div>
      </div>

      <div className="hcard-actions">
        <button
          type="button"
          className="hcard-flip"
          onClick={() => setFlipped((v) => !v)}
          aria-pressed={flipped}
          aria-label={flipped ? `Mostrar frente de ${product.name}` : `Ver ingredientes de ${product.name}`}
          data-cursor="virar"
        >
          <FlipIcon />
        </button>
        <button
          type="button"
          className="hcard-add"
          onClick={addToCart}
          data-cursor="pegar"
          aria-label={`Adicionar ${product.name} ao pedido`}
        >
          <PlusIcon /><span>Pegar</span>
        </button>
      </div>
    </article>
  );
}
