import type { Lang } from "./config";

// The phone's hand, left to right, and what the table says when you play each card.
export const HAND = ["hearts_14", "hearts_12", "hearts_11", "hearts_5", "diamonds_5", "hearts_2"] as const;
export type HandCard = (typeof HAND)[number];

const RANKS: Record<Lang, Record<string, string>> = {
  en: { "14": "Ace", "13": "King", "12": "Queen", "11": "Jack" },
  sv: {
    "14": "ess", "13": "kung", "12": "dam", "11": "knekt", "10": "tio", "9": "nio", "8": "åtta",
    "7": "sju", "6": "sex", "5": "fem", "4": "fyra", "3": "tre", "2": "två",
  },
};
const SUITS: Record<Lang, Record<string, string>> = {
  en: { hearts: "hearts", diamonds: "diamonds", spades: "spades", clubs: "clubs" },
  sv: { hearts: "hjärter", diamonds: "ruter", spades: "spader", clubs: "klöver" },
};

// "Ace of hearts", "Hjärter ess".
export function cardName(lang: Lang, id: string) {
  const [suit, rank] = id.split("_");
  const r = RANKS[lang][rank] ?? rank;
  const name = lang === "sv" ? `${SUITS.sv[suit]} ${r}` : `${r} of ${SUITS.en[suit]}`;
  return name[0].toUpperCase() + name.slice(1);
}

export const COPY = {
  en: {
    locale: "en_GB",
    meta: {
      title: "Play Pidro Online: The Card Game in Your Browser or the App",
      description:
        "Play Pidro online in your browser at play.pidro.online or in the free app for iPhone, iPad and Android. Two against two, with Finnish or Louisiana rules.",
    },
    nav: { label: "Main", home: "Pidro, home", learn: "Learn", rules: "Rules", signIn: "Sign in", other: "Svenska" },
    footer: {
      contact: "Contact",
      news: "News",
      privacy: "Privacy",
      terms: "Terms",
      purchases: "In-app purchases",
      deleteAccount: "Delete account",
    },
    stores: {
      appStore: "Download on the App Store",
      googlePlay: "Get it on Google Play",
      browser: "Or play in your browser",
    },
    hero: {
      title: "Play Pidro, the card game for two against two",
      lead: "With friends, with strangers or with bots. Finnish or Louisiana rules. It’s free.",
    },
    phone: {
      alt: "A game of Pidro on a phone. Hearts are trumps, your partner has played the 7, the others the 10 and the king. It is your turn.",
      play: (card: string) => `Play the ${card}`,
      say: {
        hearts_14: "The ace takes the king. Two points for your team.",
        hearts_12: "The king is higher. They get the 10.",
        hearts_11: "The king takes your jack and the 10.",
        hearts_5: "The king takes your 5. That one hurts.",
        diamonds_5: "The king takes your 5. That one hurts.",
        hearts_2: "The king wins, but the 2 is always yours. One point.",
      } satisfies Record<HandCard, string>,
      again: "Play it again",
      back: "Take it back",
    },
    lesson: {
      title: "Never played cards?",
      body: "You learn it by playing. Six small levels, and in the last one you play a whole hand.",
      link: "Start with the first card",
      cardsLabel: "Start the lesson",
    },
    friends: {
      title: "Play with your own people",
      body: [
        "Start a table, send the link, and talk while the last chair fills.",
        "Or sit down at an open table. When nobody else is up, Antti, Jocke and Marcel are. They are bots.",
      ],
      tableAlt: "A private Pidro table. Three friends are talking while they wait for the fourth.",
      lobbyAlt: "The list of open Pidro tables, with Finnish and Louisiana rules.",
    },
    about: {
      title: "What is Pidro?",
      body: "Pidro is a trick-taking card game for four players in two teams. You bid on how many of the 14 points your team will win, and the highest bid names the trump suit. It is played in Finland, most of all in Ostrobothnia, and in Louisiana, where it is called Pedro. Pitch and Cinch are its cousins.",
      trumps: "The fourteen trumps when hearts are named, from high to low, and what they are worth.",
      finnish: {
        title: "Finnish rules",
        body: "Only trumps are played. When you have none left, you are out until the next hand. Lowest bid is 6.",
        link: "Read the Finnish Pidro rules",
      },
      louisiana: {
        title: "Louisiana rules",
        body: "You can lead any suit, and the others follow it or play a trump. Lowest bid is 7.",
        link: "Read the Louisiana Pedro rules",
      },
    },
    faq: {
      title: "Good to know",
      items: [
        {
          q: "Is Pidro free?",
          a: "Yes. You can play people and bots for free on iPhone, iPad, Android and in the browser. Pidro Premium takes away the ads and lets you choose how your table and cards look.",
        },
        {
          q: "Can I play with my friends?",
          a: "Yes. Start a private table and send them the link. Your partner sits across from you.",
        },
        {
          q: "What if someone leaves in the middle of a game?",
          a: "A bot takes the seat right away, and the other three play on.",
        },
        {
          q: "I played the old Pidro. Is my name still there?",
          a: "Yes. Update the app and sign in as you always have. Your name, your games and your Premium come with you.",
        },
      ],
    },
    closing: "Your seat is free",
  },
  sv: {
    locale: "sv_SE",
    meta: {
      title: "Spela Pidro online: kortspelet i webbläsaren eller i appen",
      description:
        "Spela Pidro online i webbläsaren på play.pidro.online eller i appen på iPhone, iPad och Android. Två mot två, med finländska regler eller Louisianaregler.",
    },
    nav: { label: "Meny", home: "Pidro, startsidan", learn: "Lär dig", rules: "Regler", signIn: "Logga in", other: "English" },
    footer: {
      contact: "Kontakt",
      news: "Nyheter",
      privacy: "Integritet",
      terms: "Villkor",
      purchases: "Köp i appen",
      deleteAccount: "Radera konto",
    },
    stores: {
      appStore: "Hämta i App Store",
      googlePlay: "Ladda ned på Google Play",
      browser: "Eller spela i webbläsaren",
    },
    hero: {
      title: "Spela Pidro, kortspelet för två mot två",
      lead: "Med vänner, med okända spelare eller mot bottar. Finländska regler eller Louisianaregler. Det är gratis.",
    },
    phone: {
      alt: "Ett parti Pidro i en telefon. Hjärter är sort, din partner har spelat sjuan och motståndarna tian och kungen. Det är din tur.",
      play: (card: string) => `Spela ${card.toLowerCase()}`,
      say: {
        hearts_14: "Esset tar kungen. Två poäng till ditt lag.",
        hearts_12: "Kungen är högre. De får tian.",
        hearts_11: "Kungen tar din knekt och tian.",
        hearts_5: "Kungen tar din femma. Det svider.",
        diamonds_5: "Kungen tar din femma. Det svider.",
        hearts_2: "Kungen vinner, men tvåan är alltid din. En poäng.",
      } satisfies Record<HandCard, string>,
      again: "Spela igen",
      back: "Ta tillbaka",
    },
    lesson: {
      title: "Aldrig spelat kort?",
      body: "Du lär dig genom att spela. Sex små nivåer, och i den sista spelar du en hel giv.",
      link: "Börja med första kortet",
      cardsLabel: "Börja lektionen",
    },
    friends: {
      title: "Spela med ditt eget gäng",
      body: [
        "Öppna ett bord, skicka länken och prata medan den sista stolen fylls.",
        "Eller sätt dig vid ett öppet bord. När ingen annan är vaken är Antti, Jocke och Marcel det. De är bottar.",
      ],
      tableAlt: "Ett eget Pidrobord. Tre vänner pratar medan de väntar på den fjärde.",
      lobbyAlt: "Listan över öppna Pidrobord, med finländska regler och Louisianaregler.",
    },
    about: {
      title: "Vad är Pidro?",
      body: "Pidro är ett sticktagningsspel för fyra spelare i två lag. Man bjuder på hur många av de 14 poängen ens lag tar hem, och det högsta budet väljer sort. Det spelas i Finland, mest i Österbotten, och i Louisiana, där det heter Pedro. Pitch och Cinch är nära släkt med det.",
      trumps: "De fjorton trumfkorten när hjärter är sort, från högst till lägst, och vad de är värda.",
      finnish: {
        title: "Finländska regler",
        body: "Bara trumf spelas. När du inte har några kvar sitter du ute till nästa giv. Lägsta bud är 6.",
        link: "Läs de finländska reglerna",
      },
      louisiana: {
        title: "Louisianaregler",
        body: "Du får spela ut vilken färg som helst, och de andra följer färg eller lägger en trumf. Lägsta bud är 7.",
        link: "Läs Louisianareglerna",
      },
    },
    faq: {
      title: "Bra att veta",
      items: [
        {
          q: "Är Pidro gratis?",
          a: "Ja. Du kan spela mot andra och mot bottar gratis på iPhone, iPad, Android och i webbläsaren. Pidro Premium tar bort reklamen och låter dig välja hur ditt bord och dina kort ser ut.",
        },
        {
          q: "Kan jag spela med mina vänner?",
          a: "Ja. Öppna ett eget bord och skicka länken till dem. Din partner sitter mitt emot dig.",
        },
        {
          q: "Vad händer om någon lämnar mitt i ett parti?",
          a: "En bot tar platsen direkt, och de andra tre spelar vidare.",
        },
        {
          q: "Jag spelade gamla Pidro. Finns mitt namn kvar?",
          a: "Ja. Uppdatera appen och logga in som vanligt. Ditt namn, dina partier och ditt Premium följer med.",
        },
      ],
    },
    closing: "Din plats är ledig",
  },
};
