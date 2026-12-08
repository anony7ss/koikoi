"use client";
import { useState, type FormEvent } from "react";
import { brand, whatsappLink } from "@/config/brand";
import { useLocale } from "@/providers/locale-provider";
import { ArrowIcon } from "./art";

export function ContactView() {
  const { t } = useLocale();
  const [name, setName] = useState("");
  const [topicIdx, setTopicIdx] = useState(0);
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(false);

  const topic = t.contactPage.topics[topicIdx] ?? t.contactPage.topics[0];

  const fullText = [
    t.contactPage.waHello,
    name ? `${t.cart.waName}: ${name}` : "",
    `${t.contactPage.waTopic}: ${topic}`,
    msg ? `${t.contactPage.waMsg}: ${msg}` : "",
  ].filter(Boolean).join("\n");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
    window.open(whatsappLink(fullText), "_blank", "noopener,noreferrer");
  };

  return (
    <section className="page-shell" data-nav="dark" data-theme-color="#FFFFFF">
      <header className="page-head">
        <h1 className="page-title" data-split>{t.contactPage.titleA} <em>{t.contactPage.titleEm}</em></h1>
        <p className="page-lead">{t.contactPage.lead}</p>
      </header>

      <div className="contact-grid">
        <div className="contact-info" data-reveal>
          <div className="info-card">
            <strong>{t.contactPage.hours}</strong>
            <p>{t.nav.hours}</p>
          </div>
          {brand.address && (
            <div className="info-card">
              <strong>{t.contactPage.counter}</strong>
              <p>{brand.address}</p>
            </div>
          )}
          <div className="info-card">
            <strong>{t.contactPage.directTitle}</strong>
            <p>{t.contactPage.directBody}</p>
            <a className="text-link" href={whatsappLink(t.contactPage.waHello)} target="_blank" rel="noopener noreferrer">
              {t.contactPage.openWa} <ArrowIcon />
            </a>
          </div>
        </div>

        <div className="contact-card" data-reveal>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label className="field" htmlFor="contact-name">
              <span>{t.contactPage.nameLabel}</span>
              <input id="contact-name" name="name" required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder={t.contactPage.namePlaceholder} />
            </label>
            <label className="field" htmlFor="contact-topic">
              <span>{t.contactPage.topicLabel}</span>
              <select id="contact-topic" name="topic" value={topicIdx} onChange={(e) => setTopicIdx(Number(e.target.value))}>
                {t.contactPage.topics.map((opt, idx) => (
                  <option key={opt} value={idx}>{opt}</option>
                ))}
              </select>
            </label>
            <label className="field" htmlFor="contact-message">
              <span>{t.contactPage.msgLabel}</span>
              <textarea id="contact-message" name="message" required rows={4} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder={t.contactPage.msgPlaceholder} />
            </label>
            <button type="submit" className="pill pill-shu pill-big">{t.contactPage.submit}</button>
            {sent && <p className="form-note">{t.contactPage.sentNote}</p>}
          </form>
        </div>
      </div>
    </section>
  );
}
