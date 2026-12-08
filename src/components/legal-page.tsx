"use client";
import { TransitionLink } from "@/providers/transition-provider";
import { useLocale } from "@/providers/locale-provider";

type DocKey = "terms" | "privacy" | "cookies";

const PATHS: Record<DocKey, "/termos" | "/privacidade" | "/cookies"> = {
  terms: "/termos",
  privacy: "/privacidade",
  cookies: "/cookies",
};

export function LegalPage({ doc }: { doc: DocKey }) {
  const { t } = useLocale();
  const data = t.legal[doc];
  const current = PATHS[doc];

  const tabs: { href: "/termos" | "/privacidade" | "/cookies"; label: string }[] = [
    { href: "/termos", label: t.legal.tabs.terms },
    { href: "/privacidade", label: t.legal.tabs.privacy },
    { href: "/cookies", label: t.legal.tabs.cookies },
  ];

  return (
    <article className="page-shell" data-nav="dark" data-theme-color="#FFFFFF">
      <header className="page-head">
        <h1 className="page-title" data-split>
          {data.title} <em>{data.accent}</em>
        </h1>
        <p className="page-lead">{data.lead}</p>
        <nav className="legal-tabs" aria-label="Legal">
          {tabs.map((tab) => (
            <TransitionLink
              key={tab.href}
              href={tab.href}
              className={`filter-pill${current === tab.href ? " is-on" : ""}`}
              aria-current={current === tab.href ? "page" : undefined}
            >
              {tab.label}
            </TransitionLink>
          ))}
        </nav>
      </header>

      <div className="legal-grid">
        {data.sections.map((section) => (
          <section key={section.title} className="legal-item" data-reveal>
            <h2>{section.title}</h2>
            {section.body.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </section>
        ))}
      </div>

      <p className="legal-foot">
        {t.legal.footPrefix}{" "}
        <TransitionLink href="/contato" className="text-link">{t.legal.footLink}</TransitionLink>.
      </p>
    </article>
  );
}
