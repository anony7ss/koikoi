import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Cookies",
  description: "Entenda como o site Sushi Kaisō usa o armazenamento local do navegador sem rastreadores publicitários.",
};

export default function CookiesPage() {
  return <LegalPage doc="cookies" />;
}
