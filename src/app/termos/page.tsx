import type { Metadata } from "next";
import { brand } from "@/config/brand";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Termos de uso",
  description: "Informações sobre o cardápio, confirmação dos pedidos, entregas, retirada e uso do site KOI KOI.",
};

const sections = [
  {
    title: "Cardápio e disponibilidade",
    body: [
      "As fotos do cardápio são ilustrativas e a montagem das peças pode variar conforme o corte do dia. Ingredientes, valores e disponibilidade são confirmados pela equipe no atendimento.",
    ],
  },
  {
    title: "Confirmação do pedido",
    body: [
      "Adicionar peças à sacola, montar sua rodada ou abrir a mensagem no WhatsApp não finaliza a compra automaticamente. O pedido só é confirmado após retorno da equipe validando itens, valor final, prazo e forma de recebimento.",
      "O total exibido soma os itens selecionados. Eventuais taxas de entrega são informadas antes da confirmação e o site não faz cobrança online.",
    ],
  },
  {
    title: "Delivery e retirada",
    body: [
      "A área de entrega, o ponto de retirada no balcão e o tempo estimado de preparo são alinhados diretamente no atendimento. Confira nome e endereço antes de enviar o pedido.",
    ],
  },
  {
    title: "Alergênicos e restrições",
    body: [
      "Nossas peças levam peixe cru, crustáceos, gergelim, soja, glúten e laticínios em áreas e utensílios compartilhados. Informe qualquer restrição alimentar à equipe antes de confirmar o pedido.",
    ],
  },
  {
    title: "Alterações e cancelamentos",
    body: [
      "Caso precise alterar ou cancelar um pedido, fale com a equipe o quanto antes pelo WhatsApp. Avaliamos o estágio do preparo respeitando os direitos do consumidor.",
    ],
  },
  {
    title: "Uso do site",
    body: [
      `O site ${brand.name} existe para explorar o cardápio, montar rodadas e facilitar o envio de pedidos. Use os campos apenas com informações reais do seu pedido.`,
    ],
  },
];

export default function TermosPage() {
  return (
    <LegalPage
      current="/termos"
      title="Termos de"
      accent="uso."
      lead={`Tudo explicado de forma direta sobre o cardápio, montagem de pedidos e atendimento na ${brand.name}.`}
      sections={sections}
    />
  );
}
