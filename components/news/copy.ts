import type { Lang } from "@/components/home/config";

export const NEWS_COPY: Record<
  Lang,
  {
    meta: { title: string; description: string };
    title: string;
    line: string;
    suffix: string;
    more: string;
    share: string;
    copied: string;
    play: string;
  }
> = {
  en: {
    meta: {
      title: "Pidro News: Updates to the Card Game",
      description:
        "What changed in the Pidro card game for iPhone, iPad, Android and the browser, written by Marcel, who builds it. Newest first.",
    },
    title: "News from Pidro",
    line: "What changed in the game, written by Marcel, who builds it.",
    // After a post's title in the browser tab and in search results.
    suffix: "Pidro News",
    more: "More news",
    share: "Share",
    copied: "Link copied",
    play: "Play Pidro",
  },
  sv: {
    meta: {
      title: "Nytt om Pidro: uppdateringar i kortspelet",
      description:
        "Vad som är nytt i kortspelet Pidro på iPhone, iPad, Android och i webbläsaren, skrivet av Marcel som bygger det. Det senaste först.",
    },
    title: "Nytt om Pidro",
    line: "Vad som är nytt i spelet, skrivet av Marcel som bygger det.",
    suffix: "Nytt om Pidro",
    more: "Fler nyheter",
    share: "Dela",
    copied: "Länken är kopierad",
    play: "Spela Pidro",
  },
};
