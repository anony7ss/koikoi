"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { money, roundPieces } from "@/data/menu";
import { useCart } from "@/providers/cart-provider";
import { gsap, motionAllowed } from "@/lib/gsap";
import { CloseIcon, PlusIcon } from "./art";

type Placed = { uid: number; id: string; name: string; image: string; price: number; x: number; y: number; rot: number };

const MAX = 12;

/** Construtor interativo: clique nas peças e elas caem com quique sobre a tábua geta. */
export function RoundBuilder() {
  const [placed, setPlaced] = useState<Placed[]>([]);
  const uid = useRef(1);
  const board = useRef<HTMLDivElement>(null);
  const { add } = useCart();

  const drop = (piece: (typeof roundPieces)[number]) => {
    if (placed.length >= MAX) return;
    const idx = placed.length;
    const col = idx % 4;
    const row = Math.floor(idx / 4);
    const idNum = uid.current++;
    const x = 14 + col * 23 + ((idNum * 7) % 5) - 2;
    const y = 18 + row * 28 + ((idNum * 11) % 6) - 3;
    const rot = ((idNum * 17) % 21) - 10;
    setPlaced((prev) => [...prev, { uid: idNum, ...piece, x, y, rot }]);

    if (motionAllowed()) {
      requestAnimationFrame(() => {
        const el = board.current?.querySelector(`[data-uid="${idNum}"]`);
        if (el) {
          gsap.fromTo(
            el,
            { y: -150, scale: 1.4, opacity: 0, rotation: rot - 25 },
            { y: 0, scale: 1, opacity: 1, rotation: rot, duration: 0.7, ease: "bounce.out" },
          );
        }
      });
    }
  };

  const remove = (idNum: number) => setPlaced((prev) => prev.filter((p) => p.uid !== idNum));
  const clear = () => setPlaced([]);
  const total = placed.reduce((s, p) => s + p.price, 0);

  const commit = () => {
    if (placed.length === 0) return;
    const grouped = new Map<string, number>();
    placed.forEach((p) => grouped.set(p.name, (grouped.get(p.name) ?? 0) + 1));
    const detail = Array.from(grouped.entries()).map(([n, q]) => `${q}x ${n}`).join(", ");
    add(
      {
        key: `rodada-${Date.now()}`,
        name: `Rodada personalizada (${placed.length} peças)`,
        price: total,
        image: placed[0].image,
        detail,
      },
      board.current,
    );
    clear();
  };

  return (
    <div className="builder">
      <div className="builder-board-col">
        <div ref={board} className="geta-board" aria-live="polite">
          <div className="geta-grain" aria-hidden="true" />
          <div className="geta-counter">
            <span>{placed.length}/{MAX} peças</span>
            <strong>{money(total)}</strong>
          </div>

          {placed.length === 0 && (
            <p className="geta-empty">Clique nas peças ao lado para montar sua tábua.</p>
          )}

          {placed.map((p) => (
            <button
              key={p.uid}
              type="button"
              data-uid={p.uid}
              className="geta-piece"
              style={{ left: `${p.x}%`, top: `${p.y}%`, transform: `rotate(${p.rot}deg)` }}
              onClick={() => remove(p.uid)}
              title={`Remover ${p.name}`}
              aria-label={`Remover ${p.name} da tábua`}
              data-cursor="tirar"
            >
              <Image src={p.image} alt={p.name} width={180} height={180} />
              <span className="geta-remove" aria-hidden="true"><CloseIcon /></span>
            </button>
          ))}
        </div>

        <div className="builder-bar">
          <button type="button" className="text-btn" onClick={clear} disabled={placed.length === 0}>
            Limpar tábua
          </button>
          <button
            type="button"
            className="pill pill-shu pill-big"
            onClick={commit}
            disabled={placed.length === 0}
            data-cursor="pedir"
          >
            Jogar rodada no pedido · {money(total)}
          </button>
        </div>
      </div>

      <div className="builder-picker">
        <div className="picker-grid">
          {roundPieces.map((piece) => (
            <button
              key={piece.id}
              type="button"
              className="picker-item"
              onClick={() => drop(piece)}
              disabled={placed.length >= MAX}
              data-cursor="colocar"
            >
              <div className="picker-img">
                <Image src={piece.image} alt={piece.name} width={220} height={220} />
              </div>
              <div className="picker-meta">
                <strong>{piece.name}</strong>
                <span>{money(piece.price)}</span>
              </div>
              <span className="picker-plus" aria-hidden="true"><PlusIcon /></span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
