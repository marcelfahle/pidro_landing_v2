import type { CardSuit } from "@/app/api/live-tables/route";
import type { Lang } from "@/components/home/config";

export interface RulesCopy {
  meta: {
    title: string;
    description: string;
  };
  backHome: string;
  contact: string;
  title: string;
  hook: string;
  ladder: {
    heading: string;
    prompt: string;
    suits: Record<CardSuit, string>;
    wrongFiveNote: (trumpName: string, wrongSuitName: string) => string;
    highest: string;
    lowest: string;
    rightFive: string;
    wrongFive: string;
    ptsOne: string;
    ptsFive: string;
    totalLine: string;
  };
  steps: {
    heading: string;
    items: Array<{ num: string; title: string; body: string }>;
  };
  quiz: {
    heading: string;
    lead: string;
    trumpBadge: string;
    prompt: string;
    correctTitle: string;
    wrongTitle: string;
    explanation: string;
    tryAgain: string;
    seatLabels: { north: string; east: string; south: string; west: string };
  };
  variants: {
    heading: string;
    finnish: {
      title: string;
      tag: string;
      rows: [string, string, string, string];
    };
    louisiana: {
      title: string;
      tag: string;
      rows: [string, string, string, string];
    };
  };
  cta: {
    heading: string;
    body: string;
  };
}

export const RULES_COPY: Record<Lang, RulesCopy> = {
  en: {
    meta: {
      title: "How to Play Pidro: Rules in 2 Minutes",
      description:
        "Learn Pidro fast with the 14-card trump ladder, the Wrong 5 rule, scoring to 62, and the difference between Finnish Pidro and Louisiana Pidro.",
    },
    backHome: "Back to Pidro",
    contact: "Contact",
    title: "How to play Pidro",
    hook: "Four players, two against two. Once trumps are named, only one suit counts, plus the other five of the same color.",
    ladder: {
      heading: "The 14 trumps, from highest to lowest",
      prompt: "Pick a trump suit to see which 5 joins it:",
      suits: {
        hearts: "Hearts",
        diamonds: "Diamonds",
        spades: "Spades",
        clubs: "Clubs",
      },
      wrongFiveNote: (trump, wrong) =>
        `When ${trump} are trump, the 5 of ${wrong} becomes a trump too. It sits right below the 5 of ${trump}, and both fives count 5 points each.`,
      highest: "Highest",
      lowest: "Lowest",
      rightFive: "Right 5",
      wrongFive: "Wrong 5",
      ptsOne: "1 pt",
      ptsFive: "5 pts",
      totalLine: "6 scoring cards = 14 points in every hand (A + J + 10 + 5 + 5 + 2).",
    },
    steps: {
      heading: "One hand in four steps",
      items: [
        {
          num: "1",
          title: "Deal 9 cards and bid (6 to 14)",
          body: "Everyone gets 9 cards. Starting left of the dealer, players bid how many of the 14 points their partnership can take, or pass. The highest bidder names the trump suit.",
        },
        {
          num: "2",
          title: "Keep only trumps, refill to 6",
          body: "In Finnish rules, the other three discard all non-trump cards and get dealt back up to 6 cards from the deck. The dealer keeps their cards, takes the rest of the deck and picks the best 6. Only trumps will be played.",
        },
        {
          num: "3",
          title: "Win tricks with point cards (and watch the 2)",
          body: "The bidder leads the first trick. The highest trump wins the trick and collects every point card in it. The one twist: the 2 of trumps always gives its 1 point to the pair that played it, even if someone else wins the trick.",
        },
        {
          num: "4",
          title: "Make your bid, or go backward",
          body: "The defending pair always keeps whatever points they won. If the bidding pair meets or beats their bid, they keep every point they took. If they fall short, they lose their bid (scores can go below zero). First pair to 62 wins.",
        },
      ],
    },
    quiz: {
      heading: "Try one trick",
      lead: "Hearts are trump. Four cards hit the table. Tap the card that wins this trick.",
      trumpBadge: "Trump: ♥ Hearts",
      prompt: "Which card wins the trick?",
      correctTitle: "Spot on. Jack of Hearts wins.",
      wrongTitle: "Close! Jack of Hearts wins this trick.",
      explanation:
        "Jack is the highest trump here, so it collects 7 points (Jack 1 + Ten 1 + Wrong 5 of Diamonds 5). The 2 of Hearts is worth 1 point, and in Pidro that point always stays with whoever played the 2.",
      tryAgain: "Reset trick",
      seatLabels: { north: "North", east: "East", south: "South", west: "West" },
    },
    variants: {
      heading: "Finnish rules vs. Louisiana rules",
      finnish: {
        title: "Finnish Pidro",
        tag: "Traditional Ostrobothnian",
        rows: [
          "Lowest bid is 6.",
          "Only trumps are played, including the same-color five.",
          "The highest trump always wins the trick.",
          "Once you run out of trumps, you sit out the rest of the hand (going cold).",
        ],
      },
      louisiana: {
        title: "Louisiana Pidro",
        tag: "All suits in play",
        rows: [
          "Lowest bid is 7. Game to 62.",
          "When trump is led, play a trump. If you have none, you are out of the hand.",
          "When another suit is led, follow it or play a trump. If you can't follow, play any card.",
          "The highest trump wins, otherwise the highest card of the suit led. The hand ends with the last trump.",
        ],
      },
    },
    cta: {
      heading: "Easiest way to learn? Play one hand against the bots.",
      body: "No account needed, no turn timer, and Count for me shows which card is winning.",
    },
  },
  sv: {
    meta: {
      title: "Så spelar du Pidro: Regler på 2 minuter",
      description:
        "Lär dig Pidro snabbt: de 14 trumfkorten i ordning, fel femma, poängräkning till 62 och skillnaden mellan finländska regler och Louisianaregler.",
    },
    backHome: "Tillbaka till Pidro",
    contact: "Kontakt",
    title: "Så spelar du Pidro",
    hook: "Fyra spelare, två mot två. När sorten är vald räknas bara den, plus den andra femman i samma färg.",
    ladder: {
      heading: "De 14 trumfkorten, från högst till lägst",
      prompt: "Välj sort för att se vilken femma som följer med:",
      suits: {
        hearts: "Hjärter",
        diamonds: "Ruter",
        spades: "Spader",
        clubs: "Klöver",
      },
      wrongFiveNote: (trump, wrong) =>
        `När ${trump} är sort blir ${wrong} fem också en trumf. Den ligger precis under ${trump} fem, och båda femmorna ger 5 poäng var.`,
      highest: "Högst",
      lowest: "Lägst",
      rightFive: "Rätt 5",
      wrongFive: "Fel 5",
      ptsOne: "1 p",
      ptsFive: "5 p",
      totalLine: "6 poängkort = 14 poäng i varje giv (E + Kn + 10 + 5 + 5 + 2).",
    },
    steps: {
      heading: "En giv i fyra steg",
      items: [
        {
          num: "1",
          title: "Dela ut 9 kort och bjud (6 till 14)",
          body: "Alla får 9 kort. Med start till vänster om givaren bjuder man hur många av de 14 poängen ens lag klarar att ta hem, eller passar. Högsta budet väljer sort.",
        },
        {
          num: "2",
          title: "Behåll bara trumf och fyll på till 6",
          body: "Med finländska regler lägger de andra tre bort allt som inte är trumf och får nya kort upp till 6 kort på hand. Givaren behåller sina kort, tar resten av leken och väljer de 6 bästa. Bara trumf spelas.",
        },
        {
          num: "3",
          title: "Ta sticken med poängkort (och håll koll på tvåan)",
          body: "Den som vann budet spelar ut först. Högsta trumfen tar sticket och alla poängkort i det. Undantaget: trumftvåan ger alltid sin poäng till laget som spelade ut den, även om motståndaren tar sticket.",
        },
        {
          num: "4",
          title: "Klara budet, annars backar ni",
          body: "Motståndarlaget får alltid behålla poängen de tog hem. Klarar budlaget sitt bud får de alla poäng de tog. Missar de budet tappar de hela budet (man kan hamna på minus). Första paret till 62 vinner.",
        },
      ],
    },
    quiz: {
      heading: "Testa ett stick",
      lead: "Hjärter är sort. Fyra kort ligger på bordet. Tryck på kortet som vinner sticket.",
      trumpBadge: "Sort: ♥ Hjärter",
      prompt: "Vilket kort tar hem sticket?",
      correctTitle: "Helt rätt. Hjärter knekt vinner.",
      wrongTitle: "Nära! Hjärter knekt tar hem sticket.",
      explanation:
        "Knekten är högsta trumfen här och drar in 7 poäng (Knekt 1 + Tia 1 + Ruter 5 som fel femma 5). Hjärter 2 ger 1 poäng, och den behåller alltid laget som spelade ut tvåan.",
      tryAgain: "Testa igen",
      seatLabels: { north: "Nord", east: "Öst", south: "Syd", west: "Väst" },
    },
    variants: {
      heading: "Finländska regler och Louisianaregler",
      finnish: {
        title: "Finländska regler",
        tag: "Klassisk österbottnisk Pidro",
        rows: [
          "Lägsta bud är 6.",
          "Endast trumf spelas, inklusive den andra femman i samma färg.",
          "Högsta trumfkortet vinner alltid sticket.",
          "När dina trumf tar slut sitter du ute resten av given (du blir kall).",
        ],
      },
      louisiana: {
        title: "Louisianaregler",
        tag: "Alla färger i spel",
        rows: [
          "Lägsta bud är 7. Man spelar till 62.",
          "Spelas trumf ut lägger du en trumf. Har du ingen är du ute ur given.",
          "Spelas en annan färg ut följer du färg eller lägger en trumf. Kan du inte följa får du lägga vilket kort som helst.",
          "Högsta trumfen tar sticket, annars högsta kortet i utspelad färg. Given slutar med sista trumfen.",
        ],
      },
    },
    cta: {
      heading: "Enklaste sättet att lära sig? Spela en giv mot bottarna.",
      body: "Inget konto behövs, ingen tidspress, och Räkna åt mig visar vilket kort som leder sticket.",
    },
  },
};
