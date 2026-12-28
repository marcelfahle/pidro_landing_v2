export const LANGS = ["en", "sv"] as const;
export type Lang = (typeof LANGS)[number];

export const STORE_LINKS = {
  ios: "https://apps.apple.com/app/pidro/id1137091987",
  android: "https://play.google.com/store/apps/details?id=com.oneapps.pidro",
} as const;

export const BROWSER_LINK = "https://play.pidro.online";

// The lesson does not exist yet. Set its address here, such as "/learn", and the
// header gets a "Learn" link and the home page its "Never played cards?" section.
export const LESSON_HREF: string | null = null;

export const RULES_HREF: Record<Lang, string> = { en: "/how-to-play-pidro", sv: "/regler" };
export const HOME_HREF: Record<Lang, string> = { en: "/", sv: "/sv" };
// Pedro as Louisiana plays it, in English only.
export const LOUISIANA_HREF = "/louisiana-pedro-rules";

// A card is its file name in public/home/cards, such as "hearts_14".
export const cardSrc = (id: string) => `/home/cards/${id}.svg`;

// The 14 trumps when hearts are named, from high to low, with their points.
export const TRUMPS: Array<[string, number]> = [
  ["hearts_14", 1],
  ["hearts_13", 0],
  ["hearts_12", 0],
  ["hearts_11", 1],
  ["hearts_10", 1],
  ["hearts_9", 0],
  ["hearts_8", 0],
  ["hearts_7", 0],
  ["hearts_6", 0],
  ["hearts_5", 5],
  ["diamonds_5", 5],
  ["hearts_4", 0],
  ["hearts_3", 0],
  ["hearts_2", 1],
];
