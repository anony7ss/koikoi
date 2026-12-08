import type { Metadata } from "next";
import { brand, whatsappLink } from "@/config/brand";
import { ContactForm } from "@/components/contact-form";
import { ArrowIcon } from "@/components/art";

export const metadata: Metadata = {
  title: "Contato",
  description: "Horários, delivery, retirada e pedidos especiais pelo WhatsApp.",
};

export default function ContatoPage() {
  return (
    <section className="page-shell" data-nav="dark" data-theme-color="#FFFFFF">
      <header className="page-head">
        <h1 className="page-title" data-split>Contato &amp; <em>pedidos</em></h1>
        <p className="page-lead">Delivery, retirada no balcão ou barcas sob encomenda para reunir a galera.</p>
      </header>

      <div className="contact-grid">
        <div className="contact-info" data-reveal>
          <div className="info-card">
            <strong>Horário</strong>
            <p>{brand.hours}</p>
          </div>
          {brand.address && (
            <div className="info-card">
              <strong>Balcão</strong>
              <p>{brand.address}</p>
            </div>
          )}
          <div className="info-card">
            <strong>Atendimento direto</strong>
            <p>Montamos sua rodada na hora. Se preferir, fale direto no WhatsApp da casa.</p>
            <a className="text-link" href={whatsappLink(`Olá, ${brand.name}!`)} target="_blank" rel="noopener noreferrer">
              Abrir WhatsApp <ArrowIcon />
            </a>
          </div>
        </div>

        <div className="contact-card" data-reveal>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
