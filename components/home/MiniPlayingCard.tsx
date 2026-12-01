import type { CardSuit, LiveCard } from "@/app/api/live-tables/route";

const RANK_LABELS: Record<number, string> = {
  14: "A",
  13: "K",
  12: "Q",
  11: "J",
};

const SUIT_GLYPHS: Record<CardSuit, string> = {
  hearts: "♥",
  diamonds: "♦",
  spades: "♠",
  clubs: "♣",
};

export function suitGlyph(suit: CardSuit): string {
  return SUIT_GLYPHS[suit];
}

export function isRedSuit(suit: CardSuit): boolean {
  return suit === "hearts" || suit === "diamonds";
}

export function MiniPlayingCard({
  card,
  className,
}: {
  card: LiveCard;
  className?: string;
}) {
  const rank = RANK_LABELS[card.rank] ?? String(card.rank);
  const glyph = SUIT_GLYPHS[card.suit];
  const color = isRedSuit(card.suit) ? "#c8102e" : "#0b2038";

  return (
    <svg
      viewBox="0 0 84 116"
      className={className}
      role="img"
      aria-label={`${rank} of ${card.suit}`}
    >
      <defs>
        <linearGradient id="miniPaper" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fbfcfe" />
          <stop offset="100%" stopColor="#e6ebf2" />
        </linearGradient>
      </defs>
      <rect
        x="1.5"
        y="1.5"
        width="81"
        height="113"
        rx="9"
        fill="url(#miniPaper)"
        stroke="rgba(10,32,56,0.22)"
        strokeWidth="1.5"
      />
      <text
        x="11"
        y="27"
        fill={color}
        fontSize={rank === "10" ? "20" : "23"}
        fontWeight="800"
        fontFamily="var(--font-bree), Georgia, serif"
        letterSpacing={rank === "10" ? "-1.5" : "0"}
      >
        {rank}
      </text>
      <text
        x="12"
        y="46"
        fill={color}
        fontSize="19"
        fontFamily="Georgia, serif"
      >
        {glyph}
      </text>
      <text
        x="51"
        y="86"
        fill={color}
        fontSize="44"
        textAnchor="middle"
        fontFamily="Georgia, serif"
      >
        {glyph}
      </text>
    </svg>
  );
}

export function MiniCardBack({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 84 116" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="miniBack" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2876b8" />
          <stop offset="100%" stopColor="#0a3e78" />
        </linearGradient>
      </defs>
      <rect
        x="1.5"
        y="1.5"
        width="81"
        height="113"
        rx="9"
        fill="#f2f5fa"
        stroke="rgba(4,16,32,0.35)"
        strokeWidth="1.5"
      />
      <rect
        x="6.5"
        y="6.5"
        width="71"
        height="103"
        rx="6"
        fill="url(#miniBack)"
        stroke="#4cc7df"
        strokeWidth="1.2"
      />
      <path
        d="M42 42 L53 58 L42 74 L31 58 Z"
        fill="none"
        stroke="rgba(255,212,71,0.55)"
        strokeWidth="1.8"
      />
    </svg>
  );
}
