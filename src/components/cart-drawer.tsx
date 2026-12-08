"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useCart } from "@/providers/cart-provider";
import { money } from "@/data/menu";
import { brand, whatsappLink } from "@/config/brand";
import { gsap, motionAllowed } from "@/lib/gsap";
import { CloseIcon, Hanko, MinusIcon, PlusIcon } from "./art";
import { TransitionLink } from "@/providers/transition-provider";

export function CartDrawer() {
  const { lines, open, setOpen, setQty, total, count, clear } = useCart();
  const panel = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"Delivery" | "Retirada">("Delivery");
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");

  useEffect(() => {
    const el = panel.current;
    if (!el) return;
    if (!motionAllowed()) return;
    if (open) {
      const card = el.querySelector(".drawer-card");
      const items = el.querySelectorAll(".drawer-line");
      if (card) gsap.fromTo(card, { xPercent: 110, rotation: 6 }, { xPercent: 0, rotation: 0, duration: 0.8, ease: "koi" });
      if (items.length) gsap.fromTo(items, { x: 60, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.05, duration: 0.6, ease: "koi", delay: 0.2 });
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  const message = [
    `Olá, ${brand.name}! Quero fazer um pedido:`,
    "",
    ...lines.map((l) => `• ${l.qty}x ${l.name}${l.detail ? ` (${l.detail})` : ""} — ${money(l.qty * l.price)}`),
    "",
    `Total: ${money(total)}`,
    `Tipo: ${mode}`,
    name ? `Nome: ${name}` : "",
    mode === "Delivery" && address ? `Endereço: ${address}` : "",
  ].filter(Boolean).join("\n");

  return (
    <div ref={panel} className={`drawer${open ? " is-open" : ""}`} aria-hidden={!open}>
      <button className="drawer-scrim" aria-label="Fechar pedido" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} />
      <aside className="drawer-card" role="dialog" aria-modal="true" aria-label="Seu pedido">
        <header className="drawer-head">
          <h2>Pedido <em>({count})</em></h2>
          <button className="icon-btn" onClick={() => setOpen(false)} aria-label="Fechar"><CloseIcon /></button>
        </header>

        {lines.length === 0 ? (
          <div className="drawer-empty">
            <Hanko className="drawer-empty-hanko" label={["空", "", "", ""]} />
            <p>Nenhuma carta na mesa ainda.</p>
            <TransitionLink href="/cardapio" className="pill pill-shu" onClick={() => setOpen(false)}>Ver o cardápio</TransitionLink>
          </div>
        ) : (
          <>
            <ul className="drawer-lines">
              {lines.map((l) => (
                <li key={l.key} className="drawer-line">
                  <div className="drawer-thumb"><Image src={l.image} alt="" width={80} height={80} /></div>
                  <div className="drawer-info">
                    <strong>{l.name}</strong>
                    {l.detail && <small>{l.detail}</small>}
                    <span>{money(l.price * l.qty)}</span>
                  </div>
                  <div className="qty">
                    <button onClick={() => setQty(l.key, l.qty - 1)} aria-label={`Remover um ${l.name}`}><MinusIcon /></button>
                    <span aria-live="polite">{l.qty}</span>
                    <button onClick={() => setQty(l.key, l.qty + 1)} aria-label={`Adicionar um ${l.name}`}><PlusIcon /></button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="drawer-form">
              <div className="seg" role="radiogroup" aria-label="Tipo de pedido">
                {(["Delivery", "Retirada"] as const).map((m) => (
                  <button key={m} role="radio" aria-checked={mode === m} className={mode === m ? "is-on" : ""} onClick={() => setMode(m)}>{m}</button>
                ))}
              </div>
              <label className="field"><span>Seu nome</span><input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
              {mode === "Delivery" && (
                <label className="field"><span>Endereço de entrega</span><input value={address} onChange={(e) => setAddress(e.target.value)} autoComplete="street-address" /></label>
              )}
            </div>
            <footer className="drawer-foot">
              <div className="drawer-total"><span>Total</span><strong>{money(total)}</strong></div>
              <a className="pill pill-shu pill-big" href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">Enviar pelo WhatsApp</a>
              <button className="text-btn" onClick={clear}>Limpar a mesa</button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
