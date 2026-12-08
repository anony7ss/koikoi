"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { money, roundPieces } from "@/data/menu";
import { useCart } from "@/providers/cart-provider";
import { useLocale } from "@/providers/locale-provider";
import { gsap, motionAllowed } from "@/lib/gsap";
import { CloseIcon, PlusIcon } from "./art";

type Placed = { uid: number; id: string; image: string; price: number; x: number; y: number; rot: number };
const MAX = 12;

export function RoundBuilder() {
  const [placed, setPlaced] = useState<Placed[]>([]);
  const uid = useRef(1);
  const board = useRef<HTMLDivElement>(null);
  const { add } = useCart();
  const { t } = useLocale();

  const pieceName = (id: string) => t.roundPieces[id] ?? id;

  const drop = (piece: (typeof roundPieces)[number]) => {
    if (placed.length >= MAX) return;
    const idx = placed.length;
    const col = idx % 4;
    const row = Math.floor(idx / 4);
    const idNum = uid.current++;
    const x = 14 + col * 23 + ((idNum * 7) % 5) - 2;
    const y = 18 + row * 28 + ((idNum * 11) % 6) - 3;
    const rot = ((idNum * 17) % 21) - 10;
    setPlaced((prev) => [...prev, { uid: idNum, id: piece.id, image: piece.image, price: piece.price, x, y, rot }]);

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
    placed.forEach((p) => {
      const name = pieceName(p.id);
      grouped.set(name, (grouped.get(name) ?? 0) + 1);
    });
    const detail = Array.from(grouped.entries()).map(([n, q]) => `${q}x ${n}`).join(", ");
    add(
      {
        key: `rodada-${Date.now()}`,
        name: `${t.cart.customRound} (${placed.length} ${t.cart.piecesUnit})`,
        price: total,
        image: placed[0].image,
        detail,
      },
      board.current,
    );
    clear();
  };

  return (
    <section className="page-shell page-shell-dark" data-nav="light" data-theme-color="#11100E">
      <header className="page-head">
        <h1 className="page-title" data-split>{t.builderPage.titleA} <em>{t.builderPage.titleEm}</em></h1>
        <p className="page-lead">{t.builderPage.lead}</p>
      </header>

      <div className="builder">
        <div className="builder-board-col">
          <div ref={board} className="geta-board" aria-live="polite">
            <div className="geta-grain" aria-hidden="true" />
            <div className="geta-counter">
              <span>{placed.length}/{MAX} {t.builderPage.piecesLabel}</span>
              <strong>{money(total)}</strong>
            </div>

            {placed.length === 0 && (
              <p className="geta-empty">{t.builderPage.emptyBoard}</p>
            )}

            {placed.map((p) => (
              <button
                key={p.uid}
                type="button"
                data-uid={p.uid}
                className="geta-piece"
                style={{ left: `${p.x}%`, top: `${p.y}%`, transform: `rotate(${p.rot}deg)` }}
                onClick={() => remove(p.uid)}
                title={`${t.builderPage.removeTitle} ${pieceName(p.id)}`}
                aria-label={`${t.builderPage.removeTitle} ${pieceName(p.id)}`}
              >
                <Image src={p.image} alt={pieceName(p.id)} width={180} height={180} loading="eager" decoding="async" />
                <span className="geta-remove" aria-hidden="true"><CloseIcon /></span>
              </button>
            ))}
          </div>

          <div className="builder-bar">
            <button type="button" className="text-btn" onClick={clear} disabled={placed.length === 0}>
              {t.builderPage.clear}
            </button>
            <button
              type="button"
              className="pill pill-shu pill-big"
              onClick={commit}
              disabled={placed.length === 0}
            >
              {t.builderPage.commit} · {money(total)}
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
              >
                <div className="picker-img">
                  <Image src={piece.image} alt={pieceName(piece.id)} width={220} height={220} loading="eager" decoding="async" />
                </div>
                <div className="picker-meta">
                  <strong>{pieceName(piece.id)}</strong>
                  <span>{money(piece.price)}</span>
                </div>
                <span className="picker-plus" aria-hidden="true"><PlusIcon /></span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
