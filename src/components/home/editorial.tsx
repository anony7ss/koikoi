"use client";
import Image from "next/image";
import { TransitionLink } from "@/providers/transition-provider";
import { useLocale } from "@/providers/locale-provider";
import { ArrowIcon } from "../art";

export function Editorial() {
  const { t } = useLocale();
  return (
    <section className="editorial" data-nav="dark" data-theme-color="#FFFFFF">
      <div className="ed-top">
        <p className="ed-manifesto" data-words>{t.editorial.manifesto}</p>
      </div>

      <div className="ed-gallery">
        <figure className="ed-fig ed-fig-tall" data-clip>
          <Image src="/images/editorial/chef-faca.webp" alt={t.editorial.capKnife} width={900} height={1200} loading="eager" decoding="async" sizes="(max-width: 800px) 92vw, 42vw" />
          <figcaption>{t.editorial.capKnife}</figcaption>
        </figure>

        <div className="ed-right">
          <figure className="ed-fig ed-fig-wide" data-clip>
            <Image src="/images/editorial/balcao-noite.webp" alt={t.editorial.capCounter} width={1400} height={788} loading="eager" decoding="async" sizes="(max-width: 800px) 92vw, 46vw" />
            <figcaption>{t.editorial.capCounter}</figcaption>
          </figure>

          <div className="ed-note" data-reveal>
            <h3>{t.editorial.noteA}<br />{t.editorial.noteB} <em>{t.editorial.noteEm}</em></h3>
            <p>{t.editorial.noteBody}</p>
            <TransitionLink href="/sobre" className="text-link">{t.editorial.noteLink} <ArrowIcon /></TransitionLink>
          </div>
        </div>
      </div>

      <figure className="ed-banner" data-clip>
        <Image src="/images/editorial/mesa-rodada.webp" alt="Sushi Kaisō" width={1800} height={1012} loading="eager" decoding="async" sizes="96vw" />
      </figure>
    </section>
  );
}
