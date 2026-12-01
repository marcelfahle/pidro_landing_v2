"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import type { Lang } from "@/components/home/config";
import { bree, nunito } from "@/components/home/fonts";
import styles from "./contact.module.css";

type TopicKey = "account" | "bug" | "rules" | "other";

const CONTACT_COPY = {
  en: {
    backHome: "Back to Pidro",
    rulesLink: "Rules",
    title: "Write to Marcel",
    lead: "Account trouble, a bug at the table, or a question about the rules. Messages go straight to Pidro support.",
    topicLabel: "What is it about?",
    topics: [
      { key: "account" as TopicKey, label: "Account / Old Pidro" },
      { key: "bug" as TopicKey, label: "Bug or problem" },
      { key: "rules" as TopicKey, label: "Rules" },
      { key: "other" as TopicKey, label: "Something else" },
    ],
    emailLabel: "Your email",
    emailPlaceholder: "you@example.com",
    nameLabel: "Pidro username or name (optional)",
    namePlaceholder: "Optional, for account help",
    bodyLabel: "Message",
    bodyPlaceholder: "Tell us what happened or what you need help with...",
    submit: "Send message",
    sending: "Sending...",
    sentTitle: "Message sent",
    sentBody: "Thanks for writing. We will reply to",
    sendAnother: "Send another message",
    genericError: "Something went wrong. Please try again.",
    homeHref: "/",
    rulesHref: "/how-to-play-pidro",
    altHref: "/kontakt",
  },
  sv: {
    backHome: "Tillbaka till Pidro",
    rulesLink: "Regler",
    title: "Skriv till Marcel",
    lead: "Problem med kontot, en bugg vid bordet eller en fråga om reglerna. Meddelandet går rakt till Pidro-supporten.",
    topicLabel: "Vad gäller det?",
    topics: [
      { key: "account" as TopicKey, label: "Konto / Gamla Pidro" },
      { key: "bug" as TopicKey, label: "Bugg eller problem" },
      { key: "rules" as TopicKey, label: "Regler" },
      { key: "other" as TopicKey, label: "Annat" },
    ],
    emailLabel: "Din e-postadress",
    emailPlaceholder: "du@exempel.se",
    nameLabel: "Pidro-namn eller förnamn (valfritt)",
    namePlaceholder: "Valfritt, för kontohjälp",
    bodyLabel: "Meddelande",
    bodyPlaceholder: "Berätta vad som hänt eller vad du behöver hjälp med...",
    submit: "Skicka meddelande",
    sending: "Skickar...",
    sentTitle: "Meddelandet är skickat",
    sentBody: "Tack för att du skrev. Vi svarar till",
    sendAnother: "Skicka ett nytt meddelande",
    genericError: "Något gick fel. Försök igen om en stund.",
    homeHref: "/sv",
    rulesHref: "/regler",
    altHref: "/contact",
  },
} as const;

export function ContactPage({ lang }: { lang: Lang }) {
  const c = CONTACT_COPY[lang];
  const [topic, setTopic] = useState<TopicKey>("account");
  const [replyEmail, setReplyEmail] = useState("");
  const [name, setName] = useState("");
  const [body, setBody] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reply_email: replyEmail,
          name,
          topic,
          page: lang === "sv" ? "/kontakt" : "/contact",
          lang,
          body,
          website: honeypot,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };

      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || c.genericError);
        return;
      }

      setStatus("sent");
    } catch {
      setStatus("error");
      setErrorMsg(c.genericError);
    }
  }

  return (
    <div
      lang={lang}
      data-parlor-page=""
      className={`${styles.page} ${bree.variable} ${nunito.variable}`}
    >
      <div className={styles.topRow}>
        <Link href={c.homeHref} className={styles.backLink}>
          <span aria-hidden="true">←</span>
          <span>{c.backHome}</span>
        </Link>

        <div className={styles.topRight}>
          <Link href={c.rulesHref} className={styles.topLink}>
            {c.rulesLink}
          </Link>
          <nav aria-label="Language" className={styles.langSwitch}>
            <Link
              href="/contact"
              aria-current={lang === "en" ? "true" : undefined}
              className={lang === "en" ? styles.langOn : styles.langOff}
            >
              EN
            </Link>
            <Link
              href="/kontakt"
              aria-current={lang === "sv" ? "true" : undefined}
              className={lang === "sv" ? styles.langOn : styles.langOff}
            >
              SV
            </Link>
          </nav>
        </div>
      </div>

      <div className={styles.cardWrap}>
        <div className={styles.cardSheet}>
          <span className={styles.indexTop} aria-hidden="true">
            <span>♠</span>
          </span>
          <span className={styles.indexBottom} aria-hidden="true">
            <span>♠</span>
          </span>

          <h1 className={styles.title}>{c.title}</h1>
          <p className={styles.lead}>{c.lead}</p>

          {status === "sent" ? (
            <div className={styles.sentBox} role="status">
              <h2 className={styles.sentTitle}>{c.sentTitle}</h2>
              <p className={styles.sentBody}>
                {c.sentBody} <strong>{replyEmail}</strong>.
              </p>
              <button
                type="button"
                className={styles.resetBtn}
                onClick={() => {
                  setBody("");
                  setStatus("idle");
                }}
              >
                {c.sendAnother}
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className={styles.form} noValidate={false}>
              {/* Hidden honeypot for spam bots */}
              <div className={styles.hpField} aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <fieldset className={styles.fieldset}>
                <legend className={styles.label}>{c.topicLabel}</legend>
                <div className={styles.topics}>
                  {c.topics.map((t) => {
                    const active = topic === t.key;
                    return (
                      <button
                        key={t.key}
                        type="button"
                        aria-pressed={active}
                        className={`${styles.topicBtn} ${active ? styles.topicBtnOn : ""}`}
                        onClick={() => setTopic(t.key)}
                      >
                        {t.label}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className={styles.fieldRow}>
                <div className={styles.field}>
                  <label htmlFor="contact-email" className={styles.label}>
                    {c.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    maxLength={160}
                    autoComplete="email"
                    placeholder={c.emailPlaceholder}
                    value={replyEmail}
                    onChange={(e) => setReplyEmail(e.target.value)}
                    className={styles.input}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="contact-name" className={styles.label}>
                    {c.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    maxLength={80}
                    autoComplete="username"
                    placeholder={c.namePlaceholder}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={styles.input}
                  />
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-body" className={styles.label}>
                  {c.bodyLabel}
                </label>
                <textarea
                  id="contact-body"
                  required
                  minLength={3}
                  maxLength={5000}
                  rows={5}
                  placeholder={c.bodyPlaceholder}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  className={styles.textarea}
                />
              </div>

              {status === "error" && (
                <p className={styles.errorBox} role="alert">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className={styles.submitBtn}
              >
                <span className={styles.submitFace}>
                  {status === "sending" ? c.sending : c.submit}
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
