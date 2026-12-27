import type { Lang } from "./config";

export type ReelId = "table" | "friends" | "rules" | "bots" | "league" | "veteran";

export interface ReelCopy {
  tab: string;
  caption: string;
  alt: string;
}

export interface AlmanacItem {
  q: string;
  a: string;
}

export interface HomeCopy {
  langName: string;
  locale: string;
  meta: {
    title: string;
    description: string;
  };
  corner: {
    rules: string;
    signIn: string;
    profile: string;
    langNav: string;
  };
  hero: {
    line1: string;
    line2: string;
    storeLine: string;
    returningLine: string;
    cardLabels: Record<string, { name: string; pts: string }>;
  };
  live: {
    badge: string;
    tablesSingular: string;
    tablesPlural: string;
    playersLabel: string;
    featuredLabel: string;
    handLabel: string;
    bidLabel: string;
    toWin: string;
    northSouth: string;
    eastWest: string;
    seatShort: { n: string; e: string; s: string; w: string };
    rules: {
      finnish: string;
      louisiana: string;
    };
  };
  reel: {
    heading: string;
    turnPhone: string;
    turnBack: string;
    prev: string;
    next: string;
    uprightAlt: string;
    items: Record<ReelId, ReelCopy>;
  };
  almanac: {
    title: string;
    scoringTitle: string;
    scoringNote: string;
    rulesLink: string;
    items: AlmanacItem[];
    signOff: string;
  };
  closing: {
    line: string;
    updateHint: string;
  };
  footer: {
    supportPrompt: string;
    supportLink: string;
    howToPlay: string;
    blog: string;
    changelog: string;
    signIn: string;
    privacy: string;
    terms: string;
    deleteAccount: string;
    iapLabel: string;
    copyright: string;
  };
}

export const COPY: Record<Lang, HomeCopy> = {
  en: {
    langName: "English",
    locale: "en_GB",
    meta: {
      title: "Pidro: The classic 2 vs 2 card game for iOS and Android",
      description:
        "Play Pidro online with friends or bots. Finnish rules and Louisiana rules, private tables, weekly leagues, and big clear cards on iPhone, iPad and Android.",
    },
    corner: {
      rules: "Rules",
      signIn: "Sign in",
      profile: "Profile",
      langNav: "Language",
    },
    hero: {
      line1: "The card game for four,",
      line2: "two against two.",
      storeLine: "Free on iPhone, iPad and Android.",
      returningLine: "Played old Pidro? Update the app and sign in. Your name, level and Premium come with you.",
      cardLabels: {
        hearts_14: { name: "Ace", pts: "1 pt" },
        hearts_11: { name: "Jack", pts: "1 pt" },
        hearts_10: { name: "10", pts: "1 pt" },
        hearts_5: { name: "Right 5", pts: "5 pts" },
        diamonds_5: { name: "Wrong 5", pts: "5 pts" },
        hearts_2: { name: "2", pts: "1 pt" },
      },
    },
    live: {
      badge: "Live",
      tablesSingular: "table playing",
      tablesPlural: "tables playing",
      playersLabel: "online",
      featuredLabel: "Featured 4-player table",
      handLabel: "Hand",
      bidLabel: "Bid",
      toWin: "to 62",
      northSouth: "North & South",
      eastWest: "East & West",
      seatShort: { n: "N", e: "E", s: "S", w: "W" },
      rules: {
        finnish: "Finnish",
        louisiana: "Louisiana",
      },
    },
    reel: {
      heading: "Inside the new Pidro",
      turnPhone: "See upright",
      turnBack: "See sideways",
      prev: "Previous screenshot",
      next: "Next screenshot",
      uprightAlt: "A four-player Pidro table in upright portrait mode",
      items: {
        table: {
          tab: "The table",
          caption: "Big, clear cards on phones and tablets. Play sideways or upright, with Count for me when you want it.",
          alt: "A four-player Pidro hand on blue felt with hearts as trumps",
        },
        friends: {
          tab: "Friends",
          caption: "Open a private table, send a link to your partner and friends, and chat while the fourth seat fills.",
          alt: "Private table waiting room with friends chatting before the game starts",
        },
        rules: {
          tab: "Finnish & Louisiana",
          caption: "Finnish Pidro and Louisiana Pidro side by side. Filter open tables by rule set or start your own.",
          alt: "Pidro lobby showing Finnish and Louisiana rule chips and open tables",
        },
        bots: {
          tab: "Bots",
          caption: "Play solo against Marcel, Antti and Jocke any hour of the night. If someone quits mid-game, a bot finishes their seat.",
          alt: "A Pidro table playing against bots Antti, Marcel and Jocke",
        },
        league: {
          tab: "Weekly league",
          caption: "Ten players per room. Climb from the 2 table through the 10, Jack and Ace up to the 5.",
          alt: "Weekly Pidro league standings in the Jack room",
        },
        veteran: {
          tab: "Old Pidro",
          caption: "Played Pidro before? Sign in as usual and your history, level, badges and Premium carry straight over.",
          alt: "Veteran Pidro profile showing Old Pidro history since 2007 and 61,944 games played",
        },
      },
    },
    almanac: {
      title: "About Pidro",
      scoringTitle: "The 14 points in every hand",
      scoringNote: "Only trumps count. Both fives of the trump color are worth 5 points each. First pair to 62 wins.",
      rulesLink: "Read the complete Pidro rules",
      items: [
        {
          q: "What kind of card game is Pidro?",
          a: "Pidro is a classic four-player partnership trick-taking game, two against two, closely related to Pedro, Pitch and Cinch. It is played across Finland (especially Ostrobothnia), Sweden and Louisiana. Players bid between 6 and 14, name the trump suit, and play for the 14 point cards in every hand.",
        },
        {
          q: "Finnish Pidro vs. Louisiana Pidro",
          a: "Both rule sets have their own tables in the app. Finnish Pidro is the traditional Ostrobothnian game where players can go cold and re-deal to six cards. In Louisiana Pidro other suits are played too, and you are out of the hand only when trump is led and you have none.",
        },
        {
          q: "What if someone quits mid-game?",
          a: "In the old app, one player walking out before a loss killed the whole game. Now a bot takes over the empty seat right away so the other three players can finish the hand and keep their points.",
        },
        {
          q: "Coming from the old Pidro app?",
          a: "It is the exact same app listing in the App Store and Google Play. Tap Update and sign in the way you always have. Your username, games played, level, friends and Pidro Premium subscription come with you at no extra cost.",
        },
        {
          q: "Can I play with friends or solo?",
          a: "Both. Open a private table and send the invite link in WhatsApp or text so your partner sits across from you, join an open public table any time of day, or play solo against bots without even creating an account.",
        },
        {
          q: "Is Pidro free to play?",
          a: "Yes. You can play online with people and solo against bots for free on iPhone, iPad and Android. Pidro Premium (monthly or yearly) removes occasional ads and supports development.",
        },
      ],
      signOff: "Marcel from Pidro",
    },
    closing: {
      line: "Play Pidro on iPhone, iPad and Android.",
      updateHint: "Already installed? Open the App Store or Google Play and tap Update.",
    },
    footer: {
      supportPrompt: "Questions or account help?",
      supportLink: "Write to us",
      howToPlay: "How to play",
      blog: "Blog",
      changelog: "Changelog",
      signIn: "Player login",
      privacy: "Privacy Policy",
      terms: "Terms of Use",
      deleteAccount: "Delete Account",
      iapLabel: "In-App Purchases",
      copyright: "Oneapps Ab Oy",
    },
  },
  sv: {
    langName: "Svenska",
    locale: "sv_SE",
    meta: {
      title: "Pidro: Det klassiska kortspelet två mot två för iOS och Android",
      description:
        "Spela Pidro online med vänner eller mot bottar. Finländska regler och Louisianaregler, egna bord, veckoligor och stora tydliga kort på iPhone, iPad och Android.",
    },
    corner: {
      rules: "Regler",
      signIn: "Logga in",
      profile: "Profil",
      langNav: "Språk",
    },
    hero: {
      line1: "Kortspelet för fyra,",
      line2: "två mot två.",
      storeLine: "Gratis på iPhone, iPad och Android.",
      returningLine: "Spelade du gamla Pidro? Uppdatera appen och logga in. Ditt namn, din nivå och ditt Premium följer med.",
      cardLabels: {
        hearts_14: { name: "Ess", pts: "1 p" },
        hearts_11: { name: "Knekt", pts: "1 p" },
        hearts_10: { name: "Tia", pts: "1 p" },
        hearts_5: { name: "Rätt femma", pts: "5 p" },
        diamonds_5: { name: "Fel femma", pts: "5 p" },
        hearts_2: { name: "Tvåa", pts: "1 p" },
      },
    },
    live: {
      badge: "Live",
      tablesSingular: "bord spelar",
      tablesPlural: "bord spelar",
      playersLabel: "vid borden",
      featuredLabel: "Utvalt fyramannabord",
      handLabel: "Giv",
      bidLabel: "Bud",
      toWin: "till 62",
      northSouth: "Nord & Syd",
      eastWest: "Öst & Väst",
      seatShort: { n: "N", e: "Ö", s: "S", w: "V" },
      rules: {
        finnish: "Finländska",
        louisiana: "Louisiana",
      },
    },
    reel: {
      heading: "Inne i nya Pidro",
      turnPhone: "Visa på höjden",
      turnBack: "Visa på bredden",
      prev: "Föregående bild",
      next: "Nästa bild",
      uprightAlt: "Ett Pidrobord med fyra spelare på höjden",
      items: {
        table: {
          tab: "Bordet",
          caption: "Stora, tydliga kort på telefon och iPad. Spela på bredden eller på höjden, med Räkna åt mig när du vill.",
          alt: "En Pidrogiv på blå filt med hjärter som sort",
        },
        friends: {
          tab: "Vänner",
          caption: "Öppna ett eget bord, skicka en länk till din partner och dina vänner och snacka medan den fjärde sätter sig.",
          alt: "Väntrum för ett eget bord där vänner chattar innan spelet börjar",
        },
        rules: {
          tab: "Finländska & Louisiana",
          caption: "Finländska regler och Louisianaregler sida vid sida. Filtrera lediga bord efter regelverk eller öppna ett nytt.",
          alt: "Pidros lobby med finländska regler, Louisianaregler och lediga bord",
        },
        bots: {
          tab: "Bottar",
          caption: "Spela själv mot Marcel, Antti och Jocke vilken tid på dygnet som helst. Om någon lämnar mitt i spelet spelar en bot vidare.",
          alt: "Ett Pidrobord mot bottarna Antti, Marcel och Jocke",
        },
        league: {
          tab: "Veckoliga",
          caption: "Tio spelare i varje rum. Klättra från tvåans bord via tian, knekten och esset upp till femman.",
          alt: "Veckans ligatabell i knektrummet",
        },
        veteran: {
          tab: "Gamla Pidro",
          caption: "Spelade du Pidro förut? Logga in som vanligt så följer din spelhistorik, nivå, märken och Premium med.",
          alt: "Spelarprofil med historik från gamla Pidro sedan 2007 och 61 944 spelade partier",
        },
      },
    },
    almanac: {
      title: "Om Pidro",
      scoringTitle: "De 14 poängen i varje giv",
      scoringNote: "Bara trumf räknas. Båda femmorna i samma färg ger 5 poäng var. Första paret till 62 vinner.",
      rulesLink: "Läs alla Pidroregler",
      items: [
        {
          q: "Vad är Pidro för kortspel?",
          a: "Pidro är det klassiska sticktagningsspelet för fyra spelare, två mot två, som spelas i Österbotten, resten av Finland, Sverige och Louisiana. Man bjuder mellan 6 och 14, väljer sort och spelar om de 14 poängkorten i varje giv.",
        },
        {
          q: "Finländska regler och Louisianaregler",
          a: "Båda varianterna har egna bord i appen. Finländska regler är det traditionella österbottniska spelet där man kan bli kall och får fylla på till sex kort. Med Louisianaregler spelas också andra färger, och du är ute ur given bara när trumf spelas ut och du inte har någon.",
        },
        {
          q: "Vad händer om någon lämnar mitt i ett parti?",
          a: "I gamla appen dog hela bordet när någon hoppade av innan de förlorade. Nu tar en bot över platsen direkt så att de andra tre kan spela klart partiet och behålla sina poäng.",
        },
        {
          q: "Kommer du från gamla Pidro?",
          a: "Det är exakt samma app i App Store och Google Play. Tryck på Uppdatera och logga in som du alltid har gjort. Ditt namn, dina spelade partier, din nivå, dina vänner och ditt Pidro Premium följer med utan extra kostnad.",
        },
        {
          q: "Kan jag spela med vänner eller ensam?",
          a: "Både och. Öppna ett eget bord och skicka länken i WhatsApp eller sms så hamnar ni vid samma bord, hoppa in på ett öppet bord när som helst, eller spela mot bottar utan att ens skapa konto.",
        },
        {
          q: "Är Pidro gratis att spela?",
          a: "Ja. Du spelar online med andra och ensam mot bottar gratis på iPhone, iPad och Android. Pidro Premium (månad eller år) tar bort reklam och hjälper till att hålla Pidro rullande.",
        },
      ],
      signOff: "Marcel från Pidro",
    },
    closing: {
      line: "Spela Pidro på iPhone, iPad och Android.",
      updateHint: "Har du redan appen? Öppna App Store eller Google Play och tryck på Uppdatera.",
    },
    footer: {
      supportPrompt: "Frågor eller hjälp med kontot?",
      supportLink: "Skriv till oss",
      howToPlay: "Regler",
      blog: "Blogg",
      changelog: "Ändringslogg",
      signIn: "Logga in",
      privacy: "Integritetspolicy",
      terms: "Användarvillkor",
      deleteAccount: "Radera konto",
      iapLabel: "Köp i appen",
      copyright: "Oneapps Ab Oy",
    },
  },
};
