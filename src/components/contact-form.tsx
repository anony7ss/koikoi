"use client";
import { useState, type FormEvent } from "react";
import { brand, whatsappLink } from "@/config/brand";

export function ContactForm() {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState("Pedido / Evento");
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(false);

  const fullText = [
    `Olá, ${brand.name}!`,
    name ? `Nome: ${name}` : "",
    `Assunto: ${topic}`,
    msg ? `Mensagem: ${msg}` : "",
  ].filter(Boolean).join("\n");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
    window.open(whatsappLink(fullText), "_blank", "noopener,noreferrer");
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label className="field">
        <span>Seu nome</span>
        <input required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Como podemos te chamar?" />
      </label>
      <label className="field">
        <span>Assunto</span>
        <select value={topic} onChange={(e) => setTopic(e.target.value)}>
          <option>Pedido / Evento</option>
          <option>Barca para grupo</option>
          <option>Reserva de balcão</option>
          <option>Outro assunto</option>
        </select>
      </label>
      <label className="field">
        <span>Mensagem</span>
        <textarea required rows={4} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Conte quantas pessoas, data ou dúvida..." />
      </label>
      <button type="submit" className="pill pill-shu pill-big">Preparar no WhatsApp</button>
      {sent && <p className="form-note">Abrimos a mensagem pronta no WhatsApp. Se não abriu, clique no link ao lado.</p>}
    </form>
  );
}
