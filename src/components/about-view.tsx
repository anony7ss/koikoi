"use client";
import Image from "next/image";
import { TransitionLink } from "@/providers/transition-provider";
import { useLocale } from "@/providers/locale-provider";
import { ArrowIcon, KaisoMark } from "@/components/art";
import { KaisoText } from "@/components/kaiso-word";

export function AboutView() {
  const { t } = useLocale();

  return (
    <article className="page-shell" data-nav="dark" data-theme-color="#FFFFFF">
      <header className="page-head">
        <h1 className="page-title" data-reveal>
          {t.aboutPage.titleA} <em><KaisoText>{t.aboutPage.titleEm}</KaisoText></em>
        </h1>
        <p className="page-lead">{t.aboutPage.lead}</p>
      </header>

      <div className="about-hero" data-clip>
        <Image src="/images/editorial/arroz-macro.webp" alt="Shari & nori" width={1600} height={1066} loading="eager" decoding="async" sizes="96vw" />
      </div>

      <section className="rules-grid">
        {t.aboutPage.rules.map((r) => (
          <div key={r.title} className="rule-card" data-reveal>
            <h2>{r.title}</h2>
            <p>{r.text}</p>
          </div>
        ))}
      </section>

      <div className="about-split">
        <figure className="about-tex" data-clip>
          <Image src="/images/editorial/salmao-textura.webp" alt="Fresh salmon" width={900} height={900} loading="eager" decoding="async" sizes="(max-width: 800px) 94vw, 44vw" />
        </figure>
        <div className="about-box" data-reveal>
          <KaisoMark className="about-crest" showWord />
          <h2>{t.aboutPage.boxTitle}</h2>
          <p>{t.aboutPage.boxBody}</p>
          <TransitionLink href="/cardapio" className="pill pill-shu pill-big">
            {t.aboutPage.cta} <ArrowIcon />
          </TransitionLink>
        </div>
      </div>
    </article>
  );
}
