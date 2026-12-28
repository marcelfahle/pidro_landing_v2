// The fixed pages, with their twin in the other language, and the day their words last
// changed. Change the date when the words change: the sitemap and the structured
// data say it. The news pages take their dates from the posts.
export const PAGES = {
  home: { en: "/", sv: "/sv", updated: "2026-12-27" },
  rules: { en: "/how-to-play-pidro", sv: "/regler", updated: "2026-12-28" },
  pitch: { en: "/how-to-play-pitch", updated: "2026-12-28" },
  cinch: { en: "/how-to-play-cinch", updated: "2026-12-28" },
  louisiana: { en: "/louisiana-pedro-rules", updated: "2026-12-28" },
  launch: { en: "/new?lang=en", sv: "/new?lang=sv", updated: "2026-12-27" },
  contact: { en: "/contact", sv: "/kontakt", updated: "2026-12-01" },
  privacy: { en: "/privacy-policy", updated: "2026-12-27" },
  terms: { en: "/terms-of-use", updated: "2026-12-27" },
  deleteAccount: { en: "/delete-account", updated: "2026-10-26" },
} as const;
