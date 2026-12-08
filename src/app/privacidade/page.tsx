import type { Metadata } from "next";
import { brand } from "@/config/brand";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacidade",
  description: "Como o site KOI KOI trata os dados da sacola, as informações de pedido e o envio pelo WhatsApp.",
};

const sections = [
  {
    title: "O que fica salvo no seu dispositivo",
    body: [
      "A sacola utiliza o armazenamento local do navegador (localStorage) para guardar peças e quantidades escolhidas, evitando que você perca sua seleção ao recarregar ou voltar ao site.",
      "Você pode apagar esses dados a qualquer momento limpando a sacola ou excluindo os dados do site no navegador.",
    ],
  },
  {
    title: "Dados do pedido",
    body: [
      "Seu nome e endereço de entrega digitados na sacola ou no formulário de contato servem exclusivamente para montar a mensagem de atendimento e não ficam armazenados em servidor próprio.",
      "Não envie senhas, dados bancários ou documentos sensíveis nos campos de mensagem.",
    ],
  },
  {
    title: "Envio pelo WhatsApp",
    body: [
      "Ao clicar para enviar o pedido ou mensagem, o texto preparado é aberto no WhatsApp e o envio depende da sua confirmação no aplicativo. As informações recebidas são usadas apenas para preparar e entregar o seu pedido.",
      "O site não coleta dados de cartão nem processa pagamentos diretamente.",
    ],
  },
  {
    title: "Registros técnicos de acesso",
    body: [
      "O servidor e a hospedagem podem registrar informações técnicas básicas (como IP, data, hora e rota acessada) estritamente para entregar o site e proteger a infraestrutura.",
    ],
  },
  {
    title: "Direitos do titular (LGPD)",
    body: [
      "Você pode solicitar confirmação, acesso, correção ou exclusão de dados compartilhados com nossa equipe a qualquer momento pelos canais da página de contato.",
    ],
  },
  {
    title: "Atualizações",
    body: [
      `Esta política pode ser revisada sempre que os canais ou recursos da ${brand.name} forem atualizados. A versão vigente fica sempre publicada nesta página.`,
    ],
  },
];

export default function PrivacidadePage() {
  return (
    <LegalPage
      current="/privacidade"
      title="Política de"
      accent="privacidade."
      lead={`Transparência sobre como a ${brand.name} trata seus dados ao montar sua rodada e enviar seu pedido.`}
      sections={sections}
    />
  );
}
