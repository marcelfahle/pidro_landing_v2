import { LOUISIANA_HREF } from "@/components/home/config";
import { type CousinCopy, PAGAT_PEDRO, trick } from "./cousins";

// Pedro as Louisiana plays it, in English only, in the look of Pitch and Cinch. The rules
// are the Louisiana rules of our tables, written for people with a deck of cards. Our
// tables play one style with no options; the page says so once, at the end. Where Pagat
// shows that tables differ, the page says to agree on it before you start.

export const LOUISIANA: CousinCopy = {
  path: LOUISIANA_HREF,
  meta: {
    title: "Louisiana Pedro Card Game Rules: Follow Suit, Strict, Cutthroat",
    description:
      "How to play Pedro as Louisiana plays it: nine cards, bids from 7 to 14, the 14 trumps, follow suit, strict and cutthroat, 28 and 56, and a whole hand scored.",
  },
  game: { name: "Pedro", alternateName: ["Louisiana Pedro", "Pidro"], players: 4 },
  sources: [PAGAT_PEDRO],
  title: "How to play Louisiana Pedro",
  hook: "Pedro is a card game for four players in two teams. This is how it is played in Louisiana.",
  lead: [
    "Each player gets nine cards and bids once. A bid is how many of the hand's 14 points your team says it will win. The highest bidder names trumps. Everyone throws away the cards that are not trumps and draws back up to six.",
    "Then you play tricks: each player lays down one card, and the highest trump wins. The points are in six trumps. The ace, jack, 10 and 2 are worth 1 each, and both fives are worth 5. Win what you bid and you score every point you won. Fall short and you lose what you bid. The first team to 62 wins.",
    "Finland plays a game of the same family under the name Pidro. That is also the name of our app.",
  ],
  sections: [
    {
      id: "styles",
      heading: "Three styles, one rule apart",
      blocks: [
        "Tables play Pedro in one of three styles. They differ in one rule only: what you may play when someone leads a card that is not a trump.",
        {
          table: {
            caption: "When someone leads a card that is not a trump",
            head: ["Style", "If you hold that suit", "If you don't"],
            rows: [
              ["[Follow suit](#follow-suit)", "Play that suit or a trump", "Play any card"],
              ["[Strict](#strict)", "Play that suit", "Play any card"],
              ["[Cutthroat](#cutthroat)", "Play any card", "Play any card"],
            ],
          },
        },
        "Follow suit is the main rule on Pagat, John McLeod's card game site. When a trump is led, every style is the same: you play a trump, or you are out.",
      ],
    },
    {
      id: "rules",
      heading: "One hand, in the order it happens",
      blocks: [
        {
          steps: [
            {
              title: "Sit in two teams",
              body: [
                "Four players sit around a table. Call the seats North, East, South and West. Partners sit across from each other: North and South are one team, East and West the other. Partners win and lose together.",
                "Play always moves to the left, from North to East to South to West and back to North.",
              ],
            },
            {
              title: "Know the trumps and their points",
              body: [
                "Use a normal deck of 52 cards. Hearts ♥ and diamonds ♦ are red. Clubs ♣ and spades ♠ are black.",
                "In every hand one suit is trumps. Trumps beat every other card, and only trumps carry points. The cards that are not trumps are called off cards.",
                "The 5 of the other suit of the same color is a trump too. When hearts are trumps, the 5♦ is a trump, not a diamond. When clubs are trumps, the 5♠ is a trump. So there are 14 trumps in each hand.",
                { trumps: "The 14 trumps when hearts are trumps, from highest to lowest, with their points" },
                "From the top: A, K, Q, J, 10, 9, 8, 7, 6, the five of trumps, the other five, 4, 3, 2. Off cards rank from the ace down to the 2.",
                "The ace, jack, 10 and 2 of trumps are worth 1 point each. Each five is worth 5. That makes 14 points in every hand. Off cards are worth nothing.",
                {
                  label: "One trick with both fives",
                  cards: [
                    ["hearts_4", "North"],
                    ["diamonds_5", "East"],
                    ["hearts_5", "South"],
                    ["hearts_3", "West"],
                  ],
                },
                "Example. Hearts are trumps. North plays the 4♥, East the 5♦, South the 5♥ and West the 3♥. South's 5♥ is the highest of the four, so North and South win both fives: 10 points.",
              ],
            },
            {
              title: "Deal nine cards each",
              body: [
                "To start the game, each player cuts one card from the same shuffled deck. The highest card deals first, and the ace is high. If two players cut the same rank, the one who comes first in the order North, East, South, West deals. After each hand the deal passes one seat to the left.",
                "The dealer gives every player nine cards, three at a time, starting with the player on their left. The 16 cards left over stay face down. They are the pack.",
              ],
            },
            {
              title: "Bid once around the table",
              body: [
                "A bid is how many points your team says it will win this hand. Bidding starts with the player on the dealer's left and goes around once. Each player speaks once: they bid a number or pass. The dealer speaks last.",
                "A bid is a number from 7 to 14. It must be higher than the bid before it. Tables differ on the lowest bid, and some start at 6. Agree on it before you start.",
                "If the three players before the dealer all pass, the dealer can't pass and must bid at least 7. At a table with the [dealer stuck at 6](#dealer-stuck-at-6), that dealer may bid 6.",
                "The highest bid wins. That player's team are the bidders. The other team are the defenders.",
                "Example. West deals. North may bid anything from 7 to 14. North, East and South pass. West may not pass and has to bid something from 7 to 14.",
              ],
            },
            {
              title: "Name trumps",
              body: [
                "The player who won the bidding names any suit. It is trumps until the end of the hand. After a [big bid](#big-bids), it must be a suit whose ace and 2 the bidder holds.",
              ],
            },
            {
              title: "Throw away off cards and draw",
              body: [
                "Every player, the dealer too, throws away all their off cards, face down.",
                "Then each player draws from the pack until they hold six cards. Drawing starts on the dealer's left and skips the dealer. A player who already holds six or more trumps draws nothing. With more than six, they [kill the extra ones](#more-than-six-trumps) before play.",
                "Off cards you draw stay in your hand, and you play them like any other card.",
                "Example. Hearts are trumps. East holds K♥ 5♦ 4♥ and six off cards. East throws away the six and draws three: 8♥, 3♣ and K♦. West, the dealer, throws away their seven off cards too. Later North leads the 9♣, and East may play the 3♣.",
                "If the pack does not hold enough cards for everyone, shuffle the thrown cards and use them to finish the drawing. Everyone gets six.",
                "Example. North deals and bids 7 in hearts with nine hearts in hand. Nobody else holds a trump, so East, South and West need 18 cards. The pack has 16. East and South draw six each. West draws the last four, then two of the shuffled thrown cards.",
              ],
            },
            {
              title: "The dealer picks six",
              body: [
                "The dealer takes every card left in the pack, adds them to the trumps they kept, and keeps any six. The rest are thrown away. Trumps the dealer throws away are laid face up for everyone to see. Other cards go face down.",
                "If you are not sure what to keep, keep in this order: the trumps with points, the king and queen of trumps, the other trumps from the highest down, the aces, kings, queens and jacks of other suits, then the highest of the rest.",
                "Example. Hearts are trumps and West deals. West kept the Q♥ and 6♥. Eight cards are left in the pack, among them the 5♥. West keeps 5♥, Q♥, 6♥, A♦, 10♠ and 8♠.",
              ],
            },
            {
              title: "Play the tricks",
              body: [
                "In a trick, each player still in the hand plays one card, in turn to the left. Playing the first card of a trick is called leading. The player who won the bidding leads the first trick, and may lead any card. The winner of each trick leads the next.",
                "When a trump is led, you must play a trump. Any trump will do: you don't have to beat the others. If you hold no trump, you are out for the rest of the hand. Lay your cards face up and play no more. Your partner plays on, and your team still keeps every point it wins.",
                "Example. Hearts are trumps. North leads the A♥. East holds K♦, 4♥ and 3♣, and must play the 4♥. If East held only 9♣ and 4♠, East would be out, would show both cards, and South would play next.",
                "The other five is a trump, so leading it is a trump lead. Hearts are trumps and North leads the 5♦. East holds K♦ and 9♣. The K♦ is a diamond, but the 5♦ is a trump, so East holds no trump and is out. South holds Q♦ and 2♥ and must play the 2♥.",
                "When an off card is led, its suit is the suit led. What you may play depends on the table's style: [follow suit](#follow-suit), [strict](#strict) or [cutthroat](#cutthroat). In every style, a player who does not hold the suit led may play any card, and stays in the hand.",
                "Example. Hearts are trumps. North leads the 9♣. East holds 7♥, 5♦, Q♠ and 4♦, and no club. East may play any of them, plays the Q♠, and is still in.",
                "The highest trump wins the trick. If nobody played a trump, the highest card of the suit led wins. A card of another off suit never wins, not even an ace.",
                "Example. Hearts are trumps. North leads the 7♣. East plays the A♠, South the 10♣ and West the 4♦. South wins with the 10♣, because the A♠ is not a club. The trick is worth nothing. If West had played the 2♥ instead, West would have won it.",
                "There is a second way to go out. Between tricks, as soon as only one player, or nobody, still holds a trump, every player without a trump is out. The one player with trumps leads them one by one, and each wins a trick on its own. When nobody holds a trump, the hand is over. Off cards still in hands are not played.",
                "Example. Hearts are trumps. North leads the A♥ and everyone plays a trump. Now only North still holds one, the K♥. East, South and West are out and show their off cards. North leads the K♥ and wins. North then holds only the 9♠, so the hand is over.",
              ],
            },
            {
              title: "Count the points",
              body: [
                "The points in a trick go to the team that won it, with one exception: the 2 of trumps. Its point goes to the team of the player who played it, whoever wins the trick.",
                {
                  label: "One trick with the 2 of trumps",
                  cards: [
                    ["hearts_14", "North"],
                    ["hearts_2", "East"],
                    ["hearts_10", "South"],
                    ["hearts_7", "West"],
                  ],
                },
                "Example. Hearts are trumps. North leads the A♥, East plays the 2♥, South the 10♥ and West the 7♥. North wins the trick. North and South get 2 points, for the ace and the 10. East and West get 1 point, for the 2 East played.",
              ],
            },
            {
              title: "Score the hand",
              body: [
                "The defenders always score the points they won.",
                "If the bidders won at least as many points as they bid, they score all the points they won. If they won fewer, they lose the number they bid.",
                {
                  table: {
                    caption: "The score is 20 to 20 and North and South bid. East and West win the rest of the 14 points.",
                    head: ["Bid and points won", "North and South", "East and West"],
                    rows: [
                      ["Bid 8, win 9", "29", "25"],
                      ["Bid 8, win 7", "12", "27"],
                    ],
                  },
                },
              ],
            },
            {
              title: "Win the game",
              body: [
                "The first team to reach 62 points at the end of a hand wins. The game never ends in the middle of a hand. The defenders can win too. If both teams reach 62 in the same hand, [the bidders win](#both-teams-pass).",
                "Example. North and South have 40, East and West 58. North and South bid 8 and win only 6. East and West win the other 8, reach 66 and win.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "the-styles",
      heading: "Follow suit, strict and cutthroat",
      blocks: [
        "These three styles differ only when someone leads an off card. In the examples hearts are trumps, North leads the 9♣, and East holds K♣, 3♣, 7♥, 5♦ and Q♠.",
        { h3: "Follow suit", id: "follow-suit" },
        "If you hold the suit led, play that suit or a trump. If you don't, play any card.",
        "Example. East may play a club or a trump: K♣, 3♣, 7♥ or 5♦. Not the Q♠.",
        { h3: "Strict", id: "strict" },
        "If you hold the suit led, you must play that suit. If you don't, play any card.",
        "Example. East may play only a club: K♣ or 3♣.",
        { h3: "Cutthroat", id: "cutthroat" },
        "You may play any card, whether you hold the suit led or not.",
        "Example. East may play any of the five.",
        "Some cutthroat tables also make the bidder lead a trump to the first trick. Agree on it before you start.",
      ],
    },
    {
      id: "options",
      heading: "Three options some tables add",
      blocks: [
        "Without them, the game is played as above.",
        { h3: "Big bids: 14-28 and 28-56", id: "big-bids" },
        "There are two more bids, 28 and 56. Both promise all 14 points.",
        {
          list: [
            "You may bid 28 only while you hold the ace and the 2 of one suit. A 28 goes over any bid up to 14.",
            "You may bid 56 only over a 28, and only while you hold the ace and the 2 of one suit.",
            "If a 28 or 56 wins, its bidder must name as trumps a suit whose ace and 2 they hold.",
            "A 28 or 56 is made only with all 14 points. Made, it scores 28 or 56. Missed, it loses 28 or 56.",
          ],
        },
        "Example. West deals. North holds A♣ and 2♣ and bids 28. East holds A♥ and 2♥ and bids 56. South holds A♦ and 2♠, which are not of one suit, and nothing goes over 56, so South can only pass. West passes. East has to name hearts.",
        {
          table: {
            caption: "The score is 20 to 20 and North and South bid. East and West win the rest of the 14 points.",
            head: ["Bid and points won", "North and South", "East and West"],
            rows: [
              ["Bid 28, win 14", "48", "20"],
              ["Bid 28, win 13", "−8", "21"],
              ["Bid 56, win 14", "76", "20"],
            ],
          },
        },
        "Tables play big bids in different ways. Agree on them before you start.",
        { h3: "Dealer stuck at 6", id: "dealer-stuck-at-6" },
        "A dealer the other three passed to may bid 6. Nobody else may ever bid 6.",
        "Example. West deals. North may still bid only 7 to 14. North, East and South pass. West may now bid 6.",
        { h3: "Game to 52", id: "game-to-52" },
        "The game ends at 52 points instead of 62. A team on 44 that bids 7 and wins 8 reaches 52 and wins.",
        "Tables play to 62, to 52, or to another number. Agree on it before you start.",
      ],
    },
    {
      id: "odd-cases",
      heading: "Odd cases",
      blocks: [
        { h3: "Everyone passes", id: "everyone-passes" },
        "This can't happen. A dealer the other three passed to has to bid.",
        { h3: "More than six trumps", id: "more-than-six-trumps" },
        "You may hold more than six cards only while they are all trumps. If you hold more than six trumps when play begins, you kill the extra ones: you lay them face up for everyone to see, and they are out of the hand. You choose which ones, but you may only kill trumps without points.",
        "You can always do this. Only six trumps carry points, so seven or more trumps always include enough without points.",
        "Example. Hearts are trumps. East is dealt A♥ K♥ J♥ 9♥ 7♥ 4♥ 3♥ 2♥ and one off card. East throws away the off card and draws nothing. East kills the 3♥ and 4♥, and plays with A♥ K♥ J♥ 9♥ 7♥ 2♥.",
        "The trumps the dealer throws away in the dealer's pick are laid face up the same way.",
        "Example. Hearts are trumps. West deals with nine hearts, A♥ down to 6♥. Three cards are left in the pack, none of them trumps. West keeps A♥ K♥ Q♥ J♥ 10♥ 9♥ and lays the 8♥, 7♥ and 6♥ face up.",
        { h3: "Both teams pass the target in one hand", id: "both-teams-pass" },
        "The bidders win, even if the defenders have more points.",
        "Example. The table plays to 52. North and South have 45, East and West 48. North and South bid 7 and win 7, so they have 52. East and West win the other 7 and have 55. North and South win the game.",
        { h3: "A score below zero", id: "below-zero" },
        "A team can go below zero. Nothing else changes. The game goes on, and that team can still win.",
        "Example. North and South have 10 points. They bid 28 and win 13. They lose 28 and now have −18.",
      ],
    },
    {
      id: "example",
      heading: "A whole hand, card by card",
      blocks: [
        "The table plays follow suit. The score is 0 to 0. West deals, and hearts will be trumps.",
        {
          table: {
            caption: "The deal",
            head: ["Seat", "Nine cards"],
            rows: [
              ["North", "A♥ 10♥ 7♥ 3♥ K♠ 9♠ 4♣ 8♦ J♦"],
              ["East", "K♥ 5♦ 4♥ Q♠ J♠ 2♣ 6♣ 9♦ 3♦"],
              ["South", "J♥ 9♥ 2♥ A♣ 10♣ 7♠ 5♠ 6♦ Q♦"],
              ["West, the dealer", "Q♥ 6♥ A♠ K♣ Q♣ 8♣ 4♦ 7♦ 10♦"],
            ],
          },
        },
        "The pack, from the top: 2♠ 9♣ 8♥ 3♣ K♦ 6♠ J♣ 4♠ 5♥ A♦ 2♦ 3♠ 5♣ 7♣ 8♠ 10♠.",
        "Bidding: North bids 8. East, South and West pass. North names hearts.",
        "Throwing and drawing: everyone throws away their off cards, North five, East six, South six and West seven. North draws 2♠ 9♣. East draws 8♥ 3♣ K♦. South draws 6♠ J♣ 4♠.",
        "The dealer's pick: West takes the last eight cards of the pack and keeps 5♥ Q♥ 6♥ A♦ 10♠ 8♠.",
        {
          table: {
            caption: "The hands for play",
            head: ["Seat", "Six cards"],
            rows: [
              ["North", "A♥ 10♥ 7♥ 3♥ 2♠ 9♣"],
              ["East", "K♥ 5♦ 4♥ 8♥ 3♣ K♦"],
              ["South", "J♥ 9♥ 2♥ 6♠ J♣ 4♠"],
              ["West", "Q♥ 6♥ 5♥ A♦ 10♠ 8♠"],
            ],
          },
        },
        {
          table: {
            caption: "The six tricks, with the points each team gets",
            head: ["Trick", "Cards, in order", "Winner", "North and South", "East and West"],
            rows: [
              trick(["1", "North A♥, East 4♥, South 9♥, West 6♥", "North", "1", "0"]),
              trick(["2", "North 9♣, East 3♣, South J♣, West 8♠ (no club)", "South", "0", "0"]),
              trick(["3", "South 4♠, West 10♠, North 2♠, East 8♥ (East has no spade and plays a trump)", "East", "0", "0"]),
              trick(["4", "East K♦, South 6♠ (no diamond), West A♦, North 3♥ (no diamond)", "North", "0", "0"]),
              trick(["5", "North 7♥, East K♥, South 2♥, West 5♥", "East", "1, for South's 2", "5"]),
              trick(["6", "East 5♦, South J♥, West Q♥, North 10♥", "West", "0", "7"]),
            ],
          },
        },
        "The score: North and South won 2 points but bid 8, so they lose 8. East and West score the 12 they won. The score is −8 to 12.",
      ],
    },
  ],
  cta: {
    heading: "Play Pedro at a free Louisiana table",
    body: "Our Louisiana tables play follow suit, to 62, and a dealer the other three passed to must bid at least 7. Sit down with friends, with other players or with bots, in the Pidro app or in your browser. It is free.",
  },
  further: {
    heading: "Further reading",
    body: [
      `For the 14 trumps in two minutes and the Finnish game, see [how to play Pedro (Pidro)](/how-to-play-pidro). Pedro's cousins have pages of their own: [Cinch](/how-to-play-cinch), also called Double Pedro, and [Pitch](/how-to-play-pitch). John McLeod's page on Pagat covers [Pedro and its relatives](${PAGAT_PEDRO}).`,
    ],
  },
};
