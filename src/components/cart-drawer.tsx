"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { useCart } from "@/providers/cart-provider";
import { useLocale } from "@/providers/locale-provider";
import { money } from "@/data/menu";
import { whatsappLink } from "@/config/brand";
import { gsap, isTouchDevice, motionAllowed } from "@/lib/gsap";
import { CloseIcon, KaisoMark, MinusIcon, PlusIcon } from "./art";
import { TransitionLink } from "@/providers/transition-provider";

export function CartDrawer() {
  const pathname = usePathname();
  const { lines, open, setOpen, setQty, total, count, clear } = useCart();
  const { t } = useLocale();
  const panel = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"delivery" | "pickup">("delivery");
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");

  // Fecha a sacola automaticamente se a rota mudar (ex: botão voltar do navegador)
  useEffect(() => {
    setOpen(false);
  }, [pathname, setOpen]);

  useEffect(() => {
    const el = panel.current;
    if (!el || !motionAllowed()) return;
    if (open) {
      const card = el.querySelector(".drawer-card");
      const items = el.querySelectorAll(".drawer-line");
      const touch = isTouchDevice();
      if (card) {
        gsap.fromTo(
          card,
          { xPercent: 105, rotation: touch ? 0 : 4 },
          { xPercent: 0, rotation: 0, duration: touch ? 0.5 : 0.72, ease: "koi", overwrite: true },
        );
      }
      if (items.length) {
        gsap.fromTo(
          items,
          { x: touch ? 28 : 52, opacity: 0 },
          { x: 0, opacity: 1, stagger: 0.035, duration: touch ? 0.38 : 0.55, ease: "koi", delay: touch ? 0.08 : 0.16, overwrite: true },
        );
      }
    } else if (document.activeElement instanceof HTMLElement && el.contains(document.activeElement)) {
      document.activeElement.blur();
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  const modeLabel = mode === "delivery" ? t.cart.delivery : t.cart.pickup;

  const lineName = (l: { key: string; name: string }) => t.products[l.key]?.name ?? l.name;
  const lineDetail = (l: { key: string; detail?: string }) => t.products[l.key]?.pieces ?? l.detail;

  const message = [
    t.cart.waIntro,
    "",
    ...lines.map((l) => {
      const det = lineDetail(l);
      return `• ${l.qty}x ${lineName(l)}${det ? ` (${det})` : ""} — ${money(l.qty * l.price)}`;
    }),
    "",
    `${t.cart.waTotal}: ${money(total)}`,
    `${t.cart.waType}: ${modeLabel}`,
    name ? `${t.cart.waName}: ${name}` : "",
    mode === "delivery" && address ? `${t.cart.waAddress}: ${address}` : "",
  ].filter(Boolean).join("\n");

  return (
    <div ref={panel} className={`drawer${open ? " is-open" : ""}`} inert={!open}>
      <button type="button" className="drawer-scrim" aria-label={t.nav.close} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} />
      <aside className="drawer-card" role="dialog" aria-modal="true" aria-label={t.cart.title}>
        <header className="drawer-head">
          <h2>{t.cart.title} <em>({count})</em></h2>
          <button type="button" className="icon-btn" onClick={() => setOpen(false)} aria-label={t.nav.close}><CloseIcon /></button>
        </header>

        {lines.length === 0 ? (
          <div className="drawer-empty">
            <KaisoMark className="drawer-empty-crest" showWord />
            <p>{t.cart.empty}</p>
            <TransitionLink href="/cardapio" className="pill pill-shu" onClick={() => setOpen(false)}>{t.cart.viewMenu}</TransitionLink>
          </div>
        ) : (
          <>
            <ul className="drawer-lines">
              {lines.map((l) => {
                const nameTxt = lineName(l);
                const detTxt = lineDetail(l);
                return (
                  <li key={l.key} className="drawer-line">
                    <div className="drawer-thumb">
                      {l.image ? (
                        <Image src={l.image} alt="" width={80} height={80} loading="eager" decoding="async" />
                      ) : (
                        <KaisoMark className="drawer-thumb-mark" />
                      )}
                    </div>
                    <div className="drawer-info">
                      <strong>{nameTxt}</strong>
                      {detTxt && <small>{detTxt}</small>}
                      <span>{money(l.price * l.qty)}</span>
                    </div>
                    <div className="qty">
                      <button type="button" onClick={() => setQty(l.key, l.qty - 1)} aria-label={`- ${nameTxt}`}><MinusIcon /></button>
                      <span aria-live="polite">{l.qty}</span>
                      <button type="button" onClick={() => setQty(l.key, l.qty + 1)} aria-label={`+ ${nameTxt}`}><PlusIcon /></button>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="drawer-form">
              <div className="seg" role="radiogroup" aria-label={t.cart.waType}>
                {(["delivery", "pickup"] as const).map((m) => (
                  <button key={m} type="button" role="radio" aria-checked={mode === m} className={mode === m ? "is-on" : ""} onClick={() => setMode(m)}>
                    {m === "delivery" ? t.cart.delivery : t.cart.pickup}
                  </button>
                ))}
              </div>
              <label className="field" htmlFor="cart-name"><span>{t.cart.name}</span><input id="cart-name" name="name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
              {mode === "delivery" && (
                <label className="field" htmlFor="cart-address"><span>{t.cart.address}</span><input id="cart-address" name="address" value={address} onChange={(e) => setAddress(e.target.value)} autoComplete="street-address" /></label>
              )}
            </div>
            <footer className="drawer-foot">
              <div className="drawer-total"><span>{t.cart.total}</span><strong>{money(total)}</strong></div>
              <a className="pill pill-shu pill-big" href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">{t.cart.whatsapp}</a>
              <button type="button" className="text-btn" onClick={clear}>{t.cart.clear}</button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
