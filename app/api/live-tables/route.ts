import { NextResponse } from "next/server";

export const revalidate = 10;

export type CardSuit = "hearts" | "diamonds" | "spades" | "clubs";

export interface LiveCard {
  rank: number; // 2..14 (11=J, 12=Q, 13=K, 14=A)
  suit: CardSuit;
}

export interface LiveTrick {
  north?: LiveCard | null;
  east?: LiveCard | null;
  south?: LiveCard | null;
  west?: LiveCard | null;
}

export interface FeaturedLiveTable {
  ruleSet: "finnish" | "louisiana";
  hand: number;
  scores: {
    ns: number;
    ew: number;
  };
  /** Present when the backend includes public table state (zero hidden hands). */
  trump: CardSuit | null;
  bid: number | null;
  trick: LiveTrick | null;
}

export interface LiveTablesPayload {
  enabled: boolean;
  minTables: number;
  playingTables: number;
  openTables: number;
  humansOnline: number;
  featuredTable: FeaturedLiveTable | null;
}

interface BackendSeat {
  is_bot?: boolean;
  user_id?: string | null;
}

interface BackendCard {
  rank?: number | string;
  suit?: string;
}

interface BackendRoom {
  status?: string;
  available_positions?: string[];
  config?: {
    rule_set?: string;
    solo?: boolean;
  };
  seats?: Record<string, BackendSeat>;
  game?: {
    hand?: number;
    scores?: {
      north_south?: number;
      east_west?: number;
    };
    trump_suit?: string | null;
    highest_bid?: number | { amount?: number } | null;
    current_trick?: Record<string, BackendCard | null> | Array<{ position?: string; card?: BackendCard }> | null;
    trick?: Record<string, BackendCard | null> | null;
  } | null;
}

const VALID_SUITS = new Set<CardSuit>(["hearts", "diamonds", "spades", "clubs"]);

function parseSuit(raw: unknown): CardSuit | null {
  if (typeof raw !== "string") return null;
  const s = raw.toLowerCase() as CardSuit;
  return VALID_SUITS.has(s) ? s : null;
}

function parseRank(raw: unknown): number | null {
  if (typeof raw === "number" && raw >= 2 && raw <= 14) return raw;
  if (typeof raw === "string") {
    const upper = raw.toUpperCase();
    if (upper === "J") return 11;
    if (upper === "Q") return 12;
    if (upper === "K") return 13;
    if (upper === "A") return 14;
    const n = Number.parseInt(upper, 10);
    if (Number.isFinite(n) && n >= 2 && n <= 14) return n;
  }
  return null;
}

function parseCard(raw: BackendCard | null | undefined): LiveCard | null {
  if (!raw || typeof raw !== "object") return null;
  const rank = parseRank(raw.rank);
  const suit = parseSuit(raw.suit);
  if (!rank || !suit) return null;
  return { rank, suit };
}

function parseTrick(game: BackendRoom["game"]): LiveTrick | null {
  const source = game?.trick ?? game?.current_trick;
  if (!source) return null;

  const trick: LiveTrick = {};
  if (Array.isArray(source)) {
    for (const play of source) {
      const pos = play?.position?.toLowerCase();
      const card = parseCard(play?.card);
      if (card && (pos === "north" || pos === "east" || pos === "south" || pos === "west")) {
        trick[pos] = card;
      }
    }
  } else if (typeof source === "object") {
    for (const pos of ["north", "east", "south", "west"] as const) {
      const card = parseCard(source[pos]);
      if (card) trick[pos] = card;
    }
  }

  return Object.keys(trick).length > 0 ? trick : null;
}

function humanCount(room: BackendRoom): number {
  return Object.values(room.seats ?? {}).filter(
    (s) => Boolean(s?.user_id) && !s?.is_bot,
  ).length;
}

/**
 * Picks a genuinely exciting 4-human live game (zero usernames returned):
 * - All 4 seats must be real human players (not solo, not bot-filled)
 * - Game must be underway (hand >= 2 or score > 0) and not a blowout
 * - Prefers tight late-game matches approaching 62, especially ones with live cards on the felt.
 */
function pickGoodFourHumanTable(rooms: BackendRoom[]): FeaturedLiveTable | null {
  const candidates = rooms.filter((r) => {
    if (r.status !== "playing") return false;
    if (r.config?.solo) return false;
    if (humanCount(r) !== 4) return false;

    const ns = r.game?.scores?.north_south ?? 0;
    const ew = r.game?.scores?.east_west ?? 0;
    const hand = r.game?.hand ?? 1;
    const maxScore = Math.max(ns, ew);
    const gap = Math.abs(ns - ew);

    // Must be an active, reasonably competitive game (avoid fresh 0-0 hand 1 or massive blowouts).
    if (hand < 2 && maxScore === 0) return false;
    if (gap > 34 && maxScore < 48) return false;
    return true;
  });

  if (candidates.length === 0) return null;

  candidates.sort((a, b) => {
    const scoreOf = (r: BackendRoom) => {
      const ns = r.game?.scores?.north_south ?? 0;
      const ew = r.game?.scores?.east_west ?? 0;
      const maxS = Math.max(ns, ew);
      const gap = Math.abs(ns - ew);
      const hasCards = parseTrick(r.game) ? 25 : 0;
      return maxS - gap * 0.55 + hasCards;
    };
    return scoreOf(b) - scoreOf(a);
  });

  const best = candidates[0];
  const ruleSet = best.config?.rule_set === "louisiana" ? "louisiana" : "finnish";
  const rawBid = best.game?.highest_bid;
  const bid =
    typeof rawBid === "number"
      ? rawBid
      : typeof rawBid === "object" && rawBid && typeof rawBid.amount === "number"
        ? rawBid.amount
        : null;

  return {
    ruleSet,
    hand: Math.max(1, best.game?.hand ?? 1),
    scores: {
      ns: best.game?.scores?.north_south ?? 0,
      ew: best.game?.scores?.east_west ?? 0,
    },
    trump: parseSuit(best.game?.trump_suit),
    bid: bid && bid >= 6 && bid <= 14 ? bid : null,
    trick: parseTrick(best.game),
  };
}

export async function GET() {
  // Set PIDRO_LIVE_SHOW=0 in Vercel to hard-disable the optional live showcase.
  const enabled = process.env.PIDRO_LIVE_SHOW !== "0";
  // Show only once there are enough concurrent playing tables (default 8; set PIDRO_LIVE_MIN_TABLES=10 if preferred).
  const parsedMin = Number.parseInt(process.env.PIDRO_LIVE_MIN_TABLES ?? "8", 10);
  const minTables = Number.isFinite(parsedMin) && parsedMin >= 1 ? parsedMin : 8;

  const empty: LiveTablesPayload = {
    enabled,
    minTables,
    playingTables: 0,
    openTables: 0,
    humansOnline: 0,
    featuredTable: null,
  };

  if (!enabled) {
    return NextResponse.json(empty, {
      headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120" },
    });
  }

  const backendOrigin = (
    process.env.PIDRO_BACKEND_ORIGIN || "https://app.pidro.online"
  ).replace(/\/$/, "");

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 2500);

  try {
    const res = await fetch(`${backendOrigin}/api/v1/rooms`, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
      next: { revalidate: 10 },
    });

    if (!res.ok) {
      return NextResponse.json(empty, {
        headers: { "Cache-Control": "public, s-maxage=15, stale-while-revalidate=30" },
      });
    }

    const json = (await res.json()) as { data?: { rooms?: BackendRoom[] } };
    const rooms = Array.isArray(json?.data?.rooms) ? json.data.rooms : [];

    const playingRooms = rooms.filter((r) => r.status === "playing" && !r.config?.solo);
    const openRooms = rooms.filter(
      (r) => r.status === "waiting" && (r.available_positions?.length ?? 0) > 0,
    );
    const humansOnline = rooms.reduce((sum, room) => sum + humanCount(room), 0);
    const featuredTable = pickGoodFourHumanTable(rooms);

    const payload: LiveTablesPayload = {
      enabled,
      minTables,
      playingTables: playingRooms.length,
      openTables: openRooms.length,
      humansOnline,
      featuredTable,
    };

    return NextResponse.json(payload, {
      headers: { "Cache-Control": "public, s-maxage=10, stale-while-revalidate=20" },
    });
  } catch {
    return NextResponse.json(empty, {
      headers: { "Cache-Control": "public, s-maxage=15, stale-while-revalidate=30" },
    });
  } finally {
    clearTimeout(timeout);
  }
}
