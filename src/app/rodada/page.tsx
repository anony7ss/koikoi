import type { Metadata } from "next";
import { RoundBuilder } from "@/components/round-builder";

export const metadata: Metadata = {
  title: "Monte sua rodada",
  description: "Monte sua própria tábua de sushi peça por peça e envie direto para o pedido.",
};

export default function RodadaPage() {
  return (
    <section className="page-shell page-shell-dark" data-nav="light" data-theme-color="#11100E">
      <header className="page-head">
        <h1 className="page-title" data-split>Monte sua <em>rodada</em></h1>
        <p className="page-lead">Escolha até 12 peças avulsas. Cada clique derruba a peça na tábua geta — clique nela para tirar.</p>
      </header>
      <RoundBuilder />
    </section>
  );
}
