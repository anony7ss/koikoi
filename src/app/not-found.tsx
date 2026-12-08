"use client";
import { TransitionLink } from "@/providers/transition-provider";
import { useLocale } from "@/providers/locale-provider";
import { KaisoMark } from "@/components/art";

export default function NotFound() {
  const { t } = useLocale();
  return (
    <section className="page-shell not-found" data-nav="dark" data-theme-color="#FFFFFF">
      <KaisoMark className="nf-crest" showWord />
      <h1 className="page-title">{t.notFound.title}</h1>
      <p className="page-lead">{t.notFound.lead}</p>
      <TransitionLink href="/" className="pill pill-shu pill-big">{t.notFound.cta}</TransitionLink>
    </section>
  );
}
