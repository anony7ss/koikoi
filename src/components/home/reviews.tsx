"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const REVIEWS = [
  {
    name: "Camila Ferreira",
    order: "Barca Koi Koi",
    quote: "O arroz chega morno no ponto certo e o salmão literalmente derrete. A barca veio impecável e todo mundo na mesa perguntou de onde era.",
  },
  {
    name: "Lucas Mendes",
    order: "Hot Roll da Casa",
    quote: "O hot roll chegou crocante de verdade, sem aquele excesso de óleo, e o tarê tem gosto de feito na hora. Virou nosso pedido fixo de sexta.",
  },
  {
    name: "Beatriz Nogueira",
    order: "Sake Nigiri & Gunkan Ikura",
    quote: "Fatia grossa, corte limpo e nori ainda estalando. Dá pra sentir a diferença no primeiro nigiri — impossível pedir uma rodada só.",
  },
];

function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className ?? "rev-star"} aria-hidden="true">
      <path d="M10 1.5l2.55 5.17 5.7.83-4.12 4.02.97 5.68L10 14.52 4.9 17.2l.97-5.68L1.75 7.5l5.7-.83L10 1.5z" fill="currentColor" />
    </svg>
  );
}

export function Reviews() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.fromTo(
      q(".rev-card"),
      { y: 48, opacity: 0 },
      {
        y: 0, opacity: 1, stagger: 0.1, duration: 0.85, ease: "koi", clearProps: "transform",
        scrollTrigger: { trigger: ".rev-grid", start: "top 86%", once: true },
      },
    );
  }, { scope: root });

  return (
    <section ref={root} className="reviews" data-nav="light" data-theme-color="#11100E">
      <div className="rev-head">
        <h2 className="sec-title" data-split>Quem prova, <em>volta.</em></h2>
        <div className="rev-score" data-reveal>
          <strong className="rev-avg">4,9</strong>
          <div>
            <div className="rev-stars" aria-label="Nota 4,9 de 5 estrelas">
              {[0, 1, 2, 3, 4].map((n) => <Star key={n} />)}
            </div>
            <span className="rev-meta">Avaliação média dos pedidos</span>
          </div>
        </div>
      </div>

      <div className="rev-grid">
        {REVIEWS.map((r) => (
          <article key={r.name} className="rev-card">
            <div className="rev-stars" aria-label="5 estrelas">
              {[0, 1, 2, 3, 4].map((n) => <Star key={n} />)}
            </div>
            <p className="rev-quote">&ldquo;{r.quote}&rdquo;</p>
            <footer className="rev-author">
              <strong>{r.name}</strong>
              <span>{r.order}</span>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}
