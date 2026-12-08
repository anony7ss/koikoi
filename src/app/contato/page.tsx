import type { Metadata } from "next";
import { ContactView } from "@/components/contact-view";

export const metadata: Metadata = {
  title: "Contato",
  description: "Horários, delivery, retirada e pedidos especiais pelo WhatsApp.",
};

export default function ContatoPage() {
  return <ContactView />;
}
