import { NEWS_ON } from "@/lib/news";

// /llms.txt: what Pidro is and the pages worth reading, for language models.
// Every fact here is also on a page. News is listed only while it is on.
export const dynamic = "force-static";

const NEWS =
  "- [News](https://www.pidro.online/news): what changed in the game, written by Marcel, who builds it. Swedish: [/nyheter](https://www.pidro.online/nyheter). Feeds: [/news/feed.xml](https://www.pidro.online/news/feed.xml), [/nyheter/feed.xml](https://www.pidro.online/nyheter/feed.xml)\n";

export function GET() {
  const text = `# Pidro

> Pidro is a trick-taking card game for four players in two teams. You can play it for free in the browser at play.pidro.online and in the Pidro app for iPhone, iPad and Android, with friends, with other players or with bots. Oneapps Ab Oy in Närpes, Finland, makes it.

Pidro is played in Finland, most of all in Ostrobothnia, and in Louisiana, where it is called Pedro. Pitch and Cinch are its cousins. You bid on how many of the 14 points your team will win, and the highest bid names the trump suit. The first pair to 62 wins.

## The two rule sets

- Finnish rules: only trumps are played. When you have none left, you are out until the next hand. The lowest bid is 6.
- Louisiana rules: you can lead any suit, and the others follow it or play a trump. The lowest bid is 7.

## Where to play

- [In the browser](https://play.pidro.online)
- [App Store, for iPhone and iPad](https://apps.apple.com/app/pidro/id1137091987)
- [Google Play, for Android](https://play.google.com/store/apps/details?id=com.oneapps.pidro)

Pidro is free. Pidro Premium takes away the ads and lets you choose how your table and cards look.

## Pages

Each page is in English; the Swedish twin follows it.

- [Home](https://www.pidro.online/): what Pidro is and where to play it. Swedish: [/sv](https://www.pidro.online/sv)
- [How to play Pedro (Pidro)](https://www.pidro.online/how-to-play-pidro): the 14 trumps, a hand in four steps, scoring, and Finnish against Louisiana rules. Swedish: [/regler](https://www.pidro.online/regler)
- [Louisiana Pedro rules](https://www.pidro.online/louisiana-pedro-rules): Pedro as Louisiana plays it, from the deal to the score; the three styles (follow suit, strict and cutthroat); big bids, the dealer stuck at 6 and the game to 52; the odd cases; and a whole hand played card by card. English only. Our Louisiana tables play follow suit, to 62, and a dealer the other three passed to must bid at least 7.
- [How to play Pitch](https://www.pidro.online/how-to-play-pitch): Pitch, also called Setback or High-Low-Jack, for four in two teams; a hand counted card by card; draw, cutthroat, five-point and 10-point Pitch; and a table of the All Fours family. English only. You can't play Pitch on this site.
- [How to play Cinch](https://www.pidro.online/how-to-play-cinch): Cinch, also called Double Pedro or High Five; a hand counted card by card; what cinching means; and how it differs from Pidro at our Louisiana tables. English only. You can't play Cinch on this site.
${NEWS_ON ? NEWS : ""}- [The new Pidro is here](https://www.pidro.online/new): the launch of the new app on 1 December 2026.
- [Contact](https://www.pidro.online/contact): write to Pidro support. Swedish: [/kontakt](https://www.pidro.online/kontakt)
- [Privacy Policy](https://www.pidro.online/privacy-policy): what the apps and the website collect, why, and for how long.
- [Terms of Use](https://www.pidro.online/terms-of-use): the terms for playing Pidro, purchases and subscriptions.
- [Delete your Pidro account](https://www.pidro.online/delete-account): how to delete an account, and what is deleted.
`;
  return new Response(text, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
