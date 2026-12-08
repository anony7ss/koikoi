import type { Metadata } from "next";
import { MenuView } from "@/components/menu-view";

export const metadata: Metadata = {
  title: "Cardápio",
  description: "Explore o cardápio da Sushi Kaisō: nigiris, rolls, temakis, sashimi e barcas.",
};

export default function CardapioPage() {
  return <MenuView />;
}
