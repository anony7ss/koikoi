import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Termos de uso",
  description: "Informações sobre o cardápio, confirmação dos pedidos, entregas, retirada e uso do site Sushi Kaisō.",
};

export default function TermosPage() {
  return <LegalPage doc="terms" />;
}
