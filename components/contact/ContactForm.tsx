"use client";

import { useState, type FormEvent } from "react";
import type { Lang } from "@/components/home/config";
import { CONTACT_COPY, type TopicKey } from "./copy";
import styles from "./contact.module.css";

// The form on /contact and /kontakt. Messages go to /api/contact.
export function ContactForm({ lang }: { lang: Lang }) {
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
    <div className={styles.column}>
      {status === "sent" ? (
        <div role="status">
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
            {status === "sending" ? c.sending : c.submit}
          </button>
        </form>
      )}
    </div>
  );
}
