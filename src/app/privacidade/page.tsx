import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacidade",
  description: "Como o site Sushi Kaisō trata os dados da sacola, as informações de pedido e o envio pelo WhatsApp.",
};

export default function PrivacidadePage() {
  return <LegalPage doc="privacy" />;
}
