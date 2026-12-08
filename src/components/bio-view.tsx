"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { brand, whatsappLink } from "@/config/brand";
import { TransitionLink } from "@/providers/transition-provider";
import { useLocale } from "@/providers/locale-provider";
import { gsap, useGSAP } from "@/lib/gsap";
import { KaisoMark } from "./art";
import { LangSwitcher } from "./lang-switcher";

type BioItem = {
  label: string;
  href: string;
  external?: boolean;
  badge?: "kaiso" | "whatsapp" | "sushi";
};

function ShareIcon() {
  return (
    <svg viewBox="0 0 24 24" className="bio-ico" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7" />
      <polyline points="16 6 12 2 8 6" />
      <line x1="12" y1="2" x2="12" y2="15" />
    </svg>
  );
}

function DotsIcon() {
  return (
    <svg viewBox="0 0 24 24" className="bio-dots" fill="currentColor" aria-hidden="true">
      <circle cx="12" cy="5.5" r="1.6" />
      <circle cx="12" cy="12" r="1.6" />
      <circle cx="12" cy="18.5" r="1.6" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="bio-wa" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L4 20l1.1-4.3A8.5 8.5 0 1 1 21 11.5Z" />
      <path d="M9.6 8.9c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.6l-.5.6c-.1.1-.2.3-.1.5.4.8 1.2 1.6 2 2 .2.1.4 0 .5-.1l.6-.5c.2-.2.4-.2.6-.1l1.5.7c.3.1.4.3.4.5v.5c0 .4-.4.9-1 1.1-.8.2-2.2 0-3.8-1-1.6-1-2.8-2.3-3.5-3.8-.5-1.1-.4-2.2 0-2.7Z" />
    </svg>
  );
}

export function BioView() {
  const root = useRef<HTMLElement>(null);
  const [toast, setToast] = useState("");
  const { t } = useLocale();

  const links: BioItem[] = [
    {
      label: t.bio.delivery,
      href: whatsappLink(t.bio.waDelivery),
      external: true,
      badge: "whatsapp",
    },
    {
      label: t.bio.menu,
      href: "/cardapio",
      badge: "kaiso",
    },
    {
      label: t.bio.event,
      href: "/contato",
      badge: "sushi",
    },
  ];

  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.timeline({ defaults: { ease: "koi" } })
      .fromTo(q(".bio-avatar"), { scale: 0.72, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.7, ease: "back.out(1.6)" })
      .fromTo(q(".bio-head > *:not(.bio-avatar)"), { y: 18, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06, duration: 0.6 }, "-=0.45")
      .fromTo(q(".bio-card"), { y: 26, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06, duration: 0.65, clearProps: "transform" }, "-=0.35");
  }, { scope: root });

  const sharePage = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: `${brand.name} · ${brand.handle}`, text: t.bio.tagline, url });
        return;
      } catch {}
    }
    try {
      await navigator.clipboard.writeText(url);
      setToast(t.bio.copied);
      window.setTimeout(() => setToast(""), 2200);
    } catch {}
  };

  const renderBadge = (badge?: BioItem["badge"]) => {
    if (badge === "kaiso") {
      return (
        <span className="bio-badge bio-badge-kaiso" aria-hidden="true">
          <KaisoMark className="bio-badge-svg" />
        </span>
      );
    }
    if (badge === "whatsapp") {
      return (
        <span className="bio-badge bio-badge-wa" aria-hidden="true">
          <WhatsAppIcon />
        </span>
      );
    }
    if (badge === "sushi") {
      return (
        <span className="bio-badge bio-badge-sushi" aria-hidden="true">
          <Image src="/images/sushi/nigiri-salmao.webp" alt="" width={44} height={44} loading="eager" />
        </span>
      );
    }
    return <span className="bio-badge-spacer" aria-hidden="true" />;
  };

  return (
    <section ref={root} className="bio-page" data-nav="light" data-theme-color="#E5392A">
      <div className="bio-shell">
        <div className="bio-top">
          <TransitionLink href="/" className="bio-top-btn" aria-label={brand.name}>
            <KaisoMark className="bio-ico" />
          </TransitionLink>
          <div className="bio-top-right">
            <LangSwitcher variant="bio" />
            <button type="button" className="bio-top-btn" onClick={sharePage} aria-label="Share">
              <ShareIcon />
            </button>
          </div>
        </div>

        <header className="bio-head">
          <div className="bio-avatar" aria-hidden="true">
            <KaisoMark className="bio-avatar-svg" showWord />
          </div>

          <h1 className="bio-handle">{brand.handle}</h1>
          <p className="bio-tagline">{t.bio.tagline}</p>

          <div className="bio-socials" aria-label="Social">
            <a href={brand.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="bio-social">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
          </div>
        </header>

        <nav className="bio-links" aria-label={brand.name}>
          {links.map((item) => {
            const content = (
              <>
                {renderBadge(item.badge)}
                <span className="bio-card-label">{item.label}</span>
                <DotsIcon />
              </>
            );
            return item.external ? (
              <a key={item.href + item.label} href={item.href} target="_blank" rel="noopener noreferrer" className="bio-card">
                {content}
              </a>
            ) : (
              <TransitionLink key={item.href + item.label} href={item.href} className="bio-card">
                {content}
              </TransitionLink>
            );
          })}
        </nav>

        <footer className="bio-foot">
          <TransitionLink href="/">{t.bio.siteLink}</TransitionLink>
        </footer>
      </div>

      {toast && (
        <div className="bio-toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </section>
  );
}
