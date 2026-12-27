// The words on /contact and /kontakt.

export type TopicKey = "account" | "bug" | "rules" | "other";

export const CONTACT_COPY = {
  en: {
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
  },
  sv: {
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
  },
} as const;
