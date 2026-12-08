import type { Metadata } from "next";
import { brand } from "@/config/brand";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Cookies",
  description: "Entenda como o site KOI KOI usa o armazenamento local do navegador sem rastreadores publicitários.",
};

const sections = [
  {
    title: "Sem cookies de anúncios ou rastreamento",
    body: [
      `O site ${brand.name} não instala cookies de publicidade, pixels de redes sociais nem rastreadores comportamentais de terceiros para seguir sua navegação.`,
    ],
  },
  {
    title: "Armazenamento local da sacola",
    body: [
      "Usamos o armazenamento local (localStorage) do próprio navegador na chave koi:cart:v1 apenas para manter as peças da sua sacola enquanto você navega entre o cardápio e a montagem de rodadas.",
      "Essas informações permanecem exclusivamente no seu aparelho e só saem dele se você escolher enviar o pedido pelo WhatsApp.",
    ],
  },
  {
    title: "Funcionamento técnico essencial",
    body: [
      "Recursos básicos de entrega de páginas e segurança da hospedagem podem operar com dados técnicos mínimos de conexão para manter o site estável e rápido em celulares e computadores.",
    ],
  },
  {
    title: "Como limpar os dados salvos",
    body: [
      "Basta clicar em Limpar a mesa dentro da sacola ou remover os dados de armazenamento deste site nas configurações de privacidade do seu navegador.",
    ],
  },
];

export default function CookiesPage() {
  return (
    <LegalPage
      current="/cookies"
      title="Política de"
      accent="cookies."
      lead={`O que fica salvo no seu navegador enquanto você monta o pedido na ${brand.name} — sem rastreamento oculto.`}
      sections={sections}
    />
  );
}
