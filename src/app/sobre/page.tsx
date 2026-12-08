import type { Metadata } from "next";
import Image from "next/image";
import { TransitionLink } from "@/providers/transition-provider";
import { ArrowIcon, Hanko } from "@/components/art";

export const metadata: Metadata = {
  title: "Regras da casa",
  description: "O manifesto do KOI KOI: hanafuda, faca afiada, arroz morno e mais uma rodada.",
};

const RULES = [
  { title: "Arroz na temperatura da mão", text: "Shari gelado mata o sabor do peixe. Servimos morno, solto e temperado no vinagre de arroz na hora." },
  { title: "Um corte, sem serrar", text: "A yanagiba desliza uma única vez pelo lombo do peixe. A fibra fica inteira e o brilho aparece na boca." },
  { title: "Nori que estala", text: "Alga murcha não entra na tábua. Os temakis e gunkans saem por último para chegar crocantes." },
  { title: "Sempre cabe mais uma", text: "No jogo de hanafuda, quem grita koi-koi dobra a aposta. Na mesa, quem pede mais uma rodada vence a noite." },
];

export default function SobrePage() {
  return (
    <article className="page-shell" data-nav="dark" data-theme-color="#FFFFFF">
      <header className="page-head">
        <h1 className="page-title" data-split>Quem grita <em>koi-koi</em> continua.</h1>
        <p className="page-lead">Nascemos da mistura entre a gráfica das cartas hanafuda e a energia de uma mesa brasileira pedindo mais uma rodada de sushi.</p>
      </header>

      <div className="about-hero" data-clip>
        <Image src="/images/editorial/arroz-macro.webp" alt="Grãos brilhantes de arroz temperado e folha de nori" width={1600} height={1066} sizes="96vw" />
      </div>

      <section className="rules-grid">
        {RULES.map((r) => (
          <div key={r.title} className="rule-card" data-reveal>
            <h2>{r.title}</h2>
            <p>{r.text}</p>
          </div>
        ))}
      </section>

      <div className="about-split">
        <figure className="about-tex" data-clip>
          <Image src="/images/editorial/salmao-textura.webp" alt="Textura de salmão fresco com marmoreio branco" width={900} height={900} sizes="(max-width: 800px) 94vw, 44vw" />
        </figure>
        <div className="about-box" data-reveal>
          <Hanko className="about-hanko" />
          <h2>Sem frescura, com precisão.</h2>
          <p>Você pode comer de hashi ou com a mão, pedir uma barca inteira ou montar 6 nigiris exatos na tábua. O que não negociamos é o frescor do corte.</p>
          <TransitionLink href="/cardapio" className="pill pill-shu pill-big">Ver o cardápio <ArrowIcon /></TransitionLink>
        </div>
      </div>
    </article>
  );
}
