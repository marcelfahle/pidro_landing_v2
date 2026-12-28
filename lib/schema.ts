import { HOME_HREF, STORE_LINKS, BROWSER_LINK, type Lang } from "@/components/home/config";
import { COPY } from "@/components/home/copy";
import type { CousinCopy } from "@/components/rules/cousins";
import { RULES_COPY } from "@/components/rules/copy";
import { SITE } from "./meta";
import { PAGES } from "./pages";

// Structured data (schema.org), only what the pages say. The nodes name each other by @id.

export const at = (path: string) => (path === "/" ? `${SITE}/` : `${SITE}${path}`);

export const ORG = { "@id": `${SITE}/#organization` };
export const MARCEL = { "@type": "Person", "@id": `${SITE}/#marcel`, name: "Marcel Fahle" };

export const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });

// Home, then the pages above this one, then this page.
export function crumbs(lang: Lang, trail: Array<[name: string, path: string]>) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [["Pidro", HOME_HREF[lang]], ...trail].map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: at(path),
    })),
  };
}

// The site, the company behind it, and the game: the app and the browser game.
export function homeGraph(lang: Lang) {
  return graph(
    { "@type": "WebSite", "@id": `${SITE}/#website`, url: at("/"), name: "Pidro", inLanguage: ["en", "sv"], publisher: ORG },
    {
      "@type": "Organization",
      ...ORG,
      name: "Oneapps Ab Oy",
      url: at("/"),
      logo: { "@type": "ImageObject", url: at("/logo-v3.png"), width: 1000, height: 604 },
      email: "support@pidro.online",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Torparvägen 15",
        postalCode: "64200",
        addressLocality: "Närpes",
        addressCountry: "FI",
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: "support@pidro.online",
        url: at(PAGES.contact[lang]),
        availableLanguage: ["English", "Swedish"],
      },
    },
    {
      "@type": ["VideoGame", "MobileApplication"],
      "@id": `${SITE}/#game`,
      name: "Pidro",
      url: at(HOME_HREF[lang]),
      description: COPY[lang].meta.description,
      image: at(`/home/og-${lang}.jpg`),
      genre: ["Card game", "Trick-taking game"],
      applicationCategory: "GameApplication",
      operatingSystem: "iOS, iPadOS, Android, web browser",
      gamePlatform: ["iPhone", "iPad", "Android", "Web browser"],
      playMode: "MultiPlayer",
      numberOfPlayers: { "@type": "QuantitativeValue", value: 4 },
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: 0, priceCurrency: "EUR" },
      downloadUrl: [STORE_LINKS.ios, STORE_LINKS.android],
      sameAs: [STORE_LINKS.ios, STORE_LINKS.android, BROWSER_LINK],
      publisher: ORG,
    },
  );
}

// The rules: an article about the card game Pidro, which Louisiana calls Pedro.
export function rulesGraph(lang: Lang) {
  const c = RULES_COPY[lang];
  const url = at(PAGES.rules[lang]);
  return graph(
    {
      "@type": "Article",
      "@id": `${url}#article`,
      url,
      mainEntityOfPage: url,
      headline: c.title,
      description: c.meta.description,
      inLanguage: lang,
      dateModified: PAGES.rules.updated,
      image: at(`/og/rules-${lang}`),
      author: ORG,
      publisher: ORG,
      about: {
        "@type": "Game",
        name: "Pidro",
        alternateName: "Pedro",
        description: COPY[lang].about.body,
        numberOfPlayers: { "@type": "QuantitativeValue", value: 4 },
      },
    },
    crumbs(lang, [[c.title, PAGES.rules[lang]]]),
  );
}

// Pitch, Cinch or Louisiana Pedro: an article about the game, and the pages its rules come from.
export function cousinGraph(c: CousinCopy, page: "pitch" | "cinch" | "louisiana") {
  const url = at(c.path);
  return graph(
    {
      "@type": "Article",
      "@id": `${url}#article`,
      url,
      mainEntityOfPage: url,
      headline: c.title,
      description: c.meta.description,
      inLanguage: "en",
      dateModified: PAGES[page].updated,
      image: at(`/og/${page}`),
      author: ORG,
      publisher: ORG,
      about: {
        "@type": "Game",
        name: c.game.name,
        alternateName: c.game.alternateName,
        ...(c.game.players && { numberOfPlayers: { "@type": "QuantitativeValue", value: c.game.players } }),
      },
      citation: c.sources,
    },
    crumbs("en", [[c.title, c.path]]),
  );
}
