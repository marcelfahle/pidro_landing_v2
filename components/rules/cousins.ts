// Pitch and Cinch, cousins of Pidro that we have no tables for. English only. Every rule
// comes from Pagat (pagat.com/allfours) or Bicycle (bicyclecards.com); where they
// differ, the page says so. Pidro's side comes from the Pidro rules page.

// A paragraph, a heading inside a section, a list, numbered steps, a table, a row of
// cards with a word under each, or the fourteen trumps with their points.
export type Block =
  | string
  | { h3: string; id: string }
  | { list: string[] }
  | { steps: Array<{ title: string; body: Block[] }> }
  | { table: { caption: string; head: string[]; rows: string[][] } }
  | { cards: Array<[id: string, label: string]>; label: string }
  | { trumps: string };

export interface CousinCopy {
  path: string;
  meta: { title: string; description: string };
  // For the structured data: the game and the pages the rules come from.
  game: { name: string; alternateName: string[]; players?: number };
  sources: string[];
  title: string;
  hook: string;
  lead: string[];
  sections: Array<{ id: string; heading: string; blocks: Block[] }>;
  cta: { heading: string; body: string };
  further: { heading: string; body: Block[] };
}

const PAGAT_PITCH = "https://www.pagat.com/allfours/pitch.html";
const PAGAT_PEDRO = "https://www.pagat.com/allfours/pedro.html";
const PAGAT_ALL_FOURS = "https://www.pagat.com/allfours/allfours.html";
const BICYCLE_PITCH = "https://bicyclecards.com/how-to-play/pitch";

// A trick in a table: each seat stays with its card, and each card with its value.
const trick = (row: string[]) =>
  row.map((cell) => cell.replace(/(North|East|South|West) /g, "$1\u00a0").replace(/([♥♦♠♣]) (\d)/g, "$1\u00a0$2"));

export const PITCH: CousinCopy = {
  path: "/how-to-play-pitch",
  meta: {
    title: "How to Play Pitch (Setback): Card Game Rules and Scoring",
    description:
      "Pitch card game rules for four players in two teams: the deal, bids from 2 to 4, High, Low, Jack and Game, scoring, 10-point Pitch, and a hand counted card by card.",
  },
  game: { name: "Pitch", alternateName: ["Setback", "High-Low-Jack"] },
  sources: [PAGAT_PITCH, BICYCLE_PITCH, PAGAT_PEDRO, PAGAT_ALL_FOURS],
  title: "How to play Pitch",
  hook: "Pitch is a card game for four players in two teams. It is also called Setback, or High-Low-Jack.",
  lead: [
    "Each player gets six cards. Then each player may bid once. A bid is the number of points your team says it will win. The highest bidder plays the first card, and its suit is trumps for that hand. A trump beats any card of another suit.",
    "Everyone plays one card in turn. Those four cards are a trick. The highest trump in it wins it. With no trump in it, the highest card of the suit played first wins. There are four points in each hand: High, Low, Jack and Game. Make your bid and you score what you won. Miss it and you lose what you bid. A team wins when it has 21 or more at the end of a hand in which it made its own bid.",
  ],
  sections: [
    {
      id: "what-you-need",
      heading: "What you need",
      blocks: [
        {
          list: [
            "Four players. Partners sit across from each other.",
            "A deck of 52 cards, without jokers. In each suit the ace is highest, then king, queen, jack, 10, and so on down to 2.",
            "Paper and a pen for the score.",
          ],
        },
      ],
    },
    {
      id: "rules",
      heading: "One hand, step by step",
      blocks: [
        {
          steps: [
            {
              title: "Deal six cards each",
              body: [
                "The dealer deals to the left, three cards at a time, until everyone has six. The rest of the deck stays face down. It is not used. The player on the dealer's left deals the next hand.",
              ],
            },
            {
              title: "Bid once around the table",
              body: [
                "A bid is a promise: the number of points your team will win in this hand. The player on the dealer's left bids first. The bidding goes around the table once.",
                "Each player bids 2, 3 or 4, or passes. Each bid must be higher than the one before.",
                "The dealer bids last. The dealer may take the bid by matching the highest bid. If the other three all pass, the dealer must bid at least 2.",
                "The player who wins the bid is called the pitcher.",
              ],
            },
            {
              title: "The first card makes trumps",
              body: [
                "The pitcher plays the first card. Its suit is trumps for the whole hand. A trump beats every card of the other three suits.",
              ],
            },
            {
              title: "Play six tricks",
              body: [
                "Going to the left, each player puts down one card. The four cards together are called a trick.",
                "If the first card is a trump, you must play a trump if you have one. If you have none, play any card.",
                "If the first card is another suit, play that suit or a trump. You may trump even when you have that suit. If you have none of that suit, play any card.",
                "The highest trump wins the trick. If there is no trump in it, the highest card of the first card's suit wins.",
                "The winner keeps the trick face down and plays the first card of the next one. It may be any card.",
              ],
            },
            {
              title: "Count the four points",
              body: [
                {
                  label: "With hearts as trumps",
                  cards: [
                    ["hearts_14", "High"],
                    ["hearts_2", "Low"],
                    ["hearts_11", "Jack"],
                    ["hearts_10", "Any 10: 10 for Game"],
                  ],
                },
                "High: 1 point to the team that played the highest trump. That is the ace if it was dealt. Only 24 cards are dealt, so it can be a lower card.",
                "Low: 1 point for the lowest trump that was dealt. It goes to the team that wins it in a trick.",
                "Jack: 1 point to the team that wins the jack of trumps in a trick. If nobody was dealt it, nobody scores it.",
                "Game: 1 point to the team with the most card value in its tricks. In every suit a 10 is worth 10, an ace 4, a king 3, a queen 2 and a jack 1. The other cards are worth nothing. The whole deck is worth 80. If the teams tie, nobody gets Game.",
              ],
            },
            {
              title: "Score the hand",
              body: [
                "If the pitcher's team won at least as many points as it bid, it scores every point it won.",
                "If it won fewer, it is set back: it loses the number it bid. A score can go below zero.",
                "The other team always scores the points it won.",
              ],
            },
            {
              title: "Win the game",
              body: [
                "A team wins when it has 21 points or more at the end of a hand in which it was the pitcher's team and made its bid.",
                "A team that reaches 21 any other way has not won yet, and play goes on. So the winning team can have fewer points than the losing team.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "example",
      heading: "One hand, counted card by card",
      blocks: [
        "North and South play against East and West. West deals. North bids 2, East passes, South bids 3, and West passes. South is the pitcher and plays the ace of hearts first, so hearts are trumps.",
        {
          table: {
            caption: "The four hands",
            head: ["Player", "Cards"],
            rows: [
              ["North", "8♥ A♣ 10♠ 9♠ 5♦ 2♣"],
              ["East", "K♥ 3♥ Q♠ 8♣ K♦ 7♦"],
              ["South", "A♥ J♥ 5♥ K♠ 10♣ 4♦"],
              ["West", "2♥ 9♥ A♠ J♣ Q♦ 6♠"],
            ],
          },
        },
        {
          table: {
            caption: "The six tricks, with the card value each one is worth for Game",
            head: ["Trick", "Cards, in the order played", "Won by", "Value"],
            rows: [
              trick(["1", "South A♥, West 9♥, North 8♥, East 3♥", "South", "A♥ 4 = 4"]),
              trick(["2", "South 5♥, West 2♥, North 2♣, East K♥", "East", "K♥ 3 = 3"]),
              trick(["3", "East K♦, South 4♦, West Q♦, North 5♦", "East", "K♦ 3 + Q♦ 2 = 5"]),
              trick(["4", "East Q♠, South K♠, West A♠, North 9♠", "West", "Q♠ 2 + K♠ 3 + A♠ 4 = 9"]),
              trick(["5", "West 6♠, North 10♠, East 7♦, South J♥", "South", "10♠ 10 + J♥ 1 = 11"]),
              trick(["6", "South 10♣, West J♣, North A♣, East 8♣", "North", "10♣ 10 + J♣ 1 + A♣ 4 = 15"]),
            ],
          },
        },
        "In trick 1, West keeps the 2 of hearts and plays the 9. In trick 2, North has no trumps left, so any card will do. In trick 5, South has no spades and wins with the jack of hearts.",
        {
          list: [
            "High: the ace of hearts, played by South. The point goes to North and South.",
            "Low: the 2 of hearts is the lowest trump dealt. East wins it in trick 2, so the point goes to East and West.",
            "Jack: South wins the jack of hearts in trick 5. The point goes to North and South.",
            "Game: North and South have 4 + 11 + 15 = 30. East and West have 3 + 5 + 9 = 17. The point goes to North and South. Only 47 of the deck's 80 were dealt.",
          ],
        },
        "North and South bid 3 and won 3, so they score 3. East and West score 1. If South had bid 4, North and South would have lost 4, and East and West would still score 1.",
      ],
    },
    {
      id: "rule-books",
      heading: "Where the rule books differ",
      blocks: [
        `The rules above follow the team game on [Pagat](${PAGAT_PITCH}), John McLeod's card game site. [Bicycle](${BICYCLE_PITCH}), the playing card maker, differs in two places, and a third rule changes from game to game. Agree on these before you start.`,
        {
          list: [
            "Smudge. The game above leaves smudge out. In Pagat's rules, smudge is a fifth bid above 4. It needs all four points and all six tricks, and it is worth 5. If it fails, the bidders lose 5. In Bicycle's rules, smudge is a bid of 4, and nobody can take it away, not even the dealer.",
            "The target. Bicycle's game is for players on their own, and the first to 7 wins. Pagat's team game goes to 21.",
            "Low. Bicycle does not say who scores Low. On this page it goes to the team that wins the lowest trump in a trick, as in Pagat's team game. In All Fours and in 10-point Pitch it goes to the team that was dealt it, whoever wins it.",
          ],
        },
      ],
    },
    {
      id: "variations",
      heading: "Other ways to play",
      blocks: [
        "Pitch changes from table to table. Here are four ways people play it, and how each changes the game above.",
        { h3: "Draw", id: "draw" },
        "The pitcher names trumps before playing the first card. Pagat doesn't say whether that card must then be a trump, so agree on it. Then each player throws away, face down, any cards they don't want. You may not throw away a trump. The dealer deals each player back up to six from the rest of the deck.",
        "Most players throw away every card that is not a trump. So more of the ace, the jack and the 2 of trumps end up in play.",
        { h3: "Cutthroat: everyone for themselves", id: "cutthroat" },
        "Two or more players each play alone. The bidding and the play are the same, and each player scores the points they win. The others tend to work together against the pitcher.",
        "Bicycle's rules are this game, for two to four players. The first to 7 wins. If the pitcher reaches 7 on the same hand as another player, the pitcher wins. If two other players reach 7 together, count the points in this order: High, Low, Jack, Game. The first to reach 7 in that count wins.",
        "In Bicycle's rules, a player who smudges and wins all four points wins the game at once. If their score was below zero, they only get the 4 points.",
        { h3: "Five points, with both bowers", id: "five-points" },
        "This Setback uses 28 cards: the ace, king, queen, jack, 10, 9 and 2 of each suit. Each player gets six, three at a time. The rest are not used.",
        "There are five points: High, Low, Game, and one for each bower. The right bower is the jack of trumps. The left bower is the other jack of the same color. Both rank between the queen and the 10 of trumps, the right bower above the left.",
        "You bid from 1 to 5. The bidding may go around more than once, but once you pass, you are out of it. It ends when all but one have passed, or when someone bids 5.",
        "The high bidder names trumps and may play any card first. Follow suit if you can. When the first card is not a trump, you may play a trump instead. The first team to 12 wins.",
        { h3: "10-point Pitch", id: "10-point" },
        "This version comes from Oklahoma. Use 52 cards and two jokers you can tell apart, one high and one low. Each of the four players gets nine cards. The rest stay face down.",
        "The trumps, from the top: ace, king, queen, jack, the other jack of the same color, the high joker, the low joker, then 10 down to 2.",
        "There are 10 points. High, Low, Jack and Game are worth 1 each. The other jack and each joker are worth 1 each to the team that wins them in a trick. The 3 of trumps is worth 3 to the team that wins it. Low goes to the team that was dealt it. Without the 3, you play for 7 points.",
        "There is one round of bidding, from 2 up to 10. The dealer may not take the bid by matching it. There is no smudge.",
        "After trumps are named, each player may throw away up to three cards and draw as many from the deck. Then everyone throws away cards until they hold six.",
        "Tables differ on what you must play to a trick, and on whether the first card must be a trump. Agree on it before you start.",
        "In another 10-point game, the lowest bid is 4. Everyone throws away every card that is not a trump, and only trumps are played. The point for Game goes to the team that wins the 10 of trumps, and the first team to 52 wins.",
      ],
    },
    {
      id: "family",
      heading: "The family: All Fours, Pitch, Pedro, Cinch and Pidro",
      blocks: [
        "Pitch is the old English game of All Fours with a bid added. Pedro made the 5 of trumps worth 5 points. Cinch, also called Double Pedro, makes the other 5 of the same color a trump worth 5 too. Pidro is that 14-point game as it is played in Finland's Ostrobothnia, with rules of its own. Louisiana plays it as Pedro.",
        {
          table: {
            caption: "The All Fours family",
            head: ["Game", "Points in a hand", "Cards that score", "Bids", "Target"],
            rows: [
              ["All Fours", "4, plus points for the turned-up card and for a refused beg", "High, Low, Jack, Game", "No bids. A turned-up card shows trumps, and a player may beg for another suit.", "7 in America, where it is also called Seven Up. 11 or 14 elsewhere."],
              ["[Pitch](#rules)", "4", "High, Low, Jack, Game", "2 to 4", "21 in teams, 7 for players on their own"],
              ["Pedro", "14", "Ace, jack, 10 and 2 of trumps: 1 each. Both fives: 5 each.", "7 to 14", "62"],
              ["[Cinch](/how-to-play-cinch)", "14", "As in Pedro", "Up to 14", "51"],
              ["[Pidro](/how-to-play-pidro)", "14", "As in Pedro", "6 to 14 in Finland, 7 to 14 in Louisiana", "62"],
            ],
          },
        },
        "The first Pedro had only one five that scored, so a hand was worth 9 points. Pagat calls that game Pitch with Fives, or Catch Five. Pagat treats Pedro, Double Pedro, Cinch and High Five as names for one game. In this table, Pedro means Pagat's main rules and Cinch means Bicycle's. They differ most in how a hand is scored.",
      ],
    },
  ],
  cta: {
    heading: "The closest game you can play here: Pidro",
    body: "You can't play Pitch on this site. Pidro is the nearest game we have: two against two, a bid, trumps, and points for the ace, jack, 10 and 2 of trumps. It is free in the app and in your browser. [How to play Pidro](/how-to-play-pidro).",
  },
  further: {
    heading: "Further reading",
    body: [
      `John McLeod's pages on Pagat go further: [Pitch and Setback](${PAGAT_PITCH}), with many more ways to play, and [All Fours](${PAGAT_ALL_FOURS}), the game it grew from.`,
    ],
  },
};
