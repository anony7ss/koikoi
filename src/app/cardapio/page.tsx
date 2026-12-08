import type { Metadata } from "next";
import { MenuView } from "@/components/menu-view";

export const metadata: Metadata = {
  title: "Cardápio",
  description: "Explore todas as cartas do baralho KOI KOI: nigiris, rolls, temakis, sashimi e barcas.",
};

export default function CardapioPage() {
  return (
    <section className="page-shell" data-nav="dark" data-theme-color="#FFFFFF">
      <header className="page-head">
        <h1 className="page-title" data-split>Cardápio</h1>
        <p className="page-lead">Vire qualquer carta para ver os ingredientes ou clique em Pegar para jogar direto no seu pedido.</p>
      </header>
      <MenuView />
    </section>
  );
}
