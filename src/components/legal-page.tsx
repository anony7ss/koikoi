import { TransitionLink } from "@/providers/transition-provider";

type LegalSection = {
  title: string;
  body: string[];
};

const TABS = [
  { href: "/termos", label: "Termos de uso" },
  { href: "/privacidade", label: "Privacidade" },
  { href: "/cookies", label: "Cookies" },
];

export function LegalPage({
  current,
  title,
  accent,
  lead,
  sections,
}: {
  current: "/termos" | "/privacidade" | "/cookies";
  title: string;
  accent: string;
  lead: string;
  sections: LegalSection[];
}) {
  return (
    <article className="page-shell" data-nav="dark" data-theme-color="#FFFFFF">
      <header className="page-head">
        <h1 className="page-title" data-split>
          {title} <em>{accent}</em>
        </h1>
        <p className="page-lead">{lead}</p>
        <nav className="legal-tabs" aria-label="Documentos legais">
          {TABS.map((tab) => (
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
        {sections.map((section) => (
          <section key={section.title} className="legal-item" data-reveal>
            <h2>{section.title}</h2>
            {section.body.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </section>
        ))}
      </div>

      <p className="legal-foot">
        Precisa falar com a equipe? Acesse a página de{" "}
        <TransitionLink href="/contato" className="text-link">contato</TransitionLink>.
      </p>
    </article>
  );
}
