"use client";
import Image from "next/image";
import { TransitionLink } from "@/providers/transition-provider";
import { ArrowIcon } from "../art";

export function Editorial() {
  return (
    <section className="editorial" data-nav="dark" data-theme-color="#FFFFFF">
      <div className="ed-top">
        <p className="ed-manifesto" data-words>
          No hanafuda, gritar koi-koi é dobrar a aposta e seguir na mesa. Aqui é igual: ninguém pede uma peça só. Faca afiada, arroz no ponto e mais uma rodada chegando.
        </p>
      </div>

      <div className="ed-gallery">
        <figure className="ed-fig ed-fig-tall" data-clip>
          <Image src="/images/editorial/chef-faca.webp" alt="Sushiman fatiando salmão com faca yanagiba sobre tábua de madeira" width={900} height={1200} sizes="(max-width: 800px) 92vw, 42vw" />
          <figcaption>Corte limpo na yanagiba</figcaption>
        </figure>

        <div className="ed-right">
          <figure className="ed-fig ed-fig-wide" data-clip>
            <Image src="/images/editorial/balcao-noite.webp" alt="Balcão de sushi à noite com lanternas vermelhas" width={1400} height={788} sizes="(max-width: 800px) 92vw, 46vw" />
            <figcaption>Balcão aceso até o último pedido</figcaption>
          </figure>

          <div className="ed-note" data-reveal>
            <h3>Menos cerimônia.<br />Mais <em>sabor.</em></h3>
            <p>
              Respeitamos o corte, a temperatura do shari e o tempo da alga. O resto é conversa boa, shoyu na medida e prato rodando na mesa.
            </p>
            <TransitionLink href="/sobre" className="text-link">Ler as regras da casa <ArrowIcon /></TransitionLink>
          </div>
        </div>
      </div>

      <figure className="ed-banner" data-clip>
        <Image src="/images/editorial/mesa-rodada.webp" alt="Mesa escura com pratos coloridos de sushi, hashi e saquê" width={1800} height={1012} loading="eager" sizes="96vw" />
      </figure>
    </section>
  );
}
