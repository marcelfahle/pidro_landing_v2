"use client";

import { useEffect, useState } from "react";
import type {
  FeaturedLiveTable,
  LiveTablesPayload,
  LiveTrick,
} from "@/app/api/live-tables/route";
import type { Lang } from "./config";
import { COPY } from "./copy";
import {
  isRedSuit,
  MiniCardBack,
  MiniPlayingCard,
  suitGlyph,
} from "./MiniPlayingCard";
import styles from "./home.module.css";

// Demo progression for ?live=demo: shows a tense 4-player late-game hearts trick card by card.
const DEMO_TRICKS: LiveTrick[] = [
  { north: { rank: 7, suit: "hearts" } },
  {
    north: { rank: 7, suit: "hearts" },
    east: { rank: 13, suit: "hearts" },
  },
  {
    north: { rank: 7, suit: "hearts" },
    east: { rank: 13, suit: "hearts" },
    south: { rank: 5, suit: "hearts" },
  },
  {
    north: { rank: 7, suit: "hearts" },
    east: { rank: 13, suit: "hearts" },
    south: { rank: 5, suit: "hearts" },
    west: { rank: 14, suit: "hearts" },
  },
];

const DEMO_BASE: LiveTablesPayload = {
  enabled: true,
  minTables: 8,
  playingTables: 11,
  openTables: 3,
  humansOnline: 42,
  featuredTable: {
    ruleSet: "finnish",
    hand: 7,
    scores: { ns: 48, ew: 44 },
    trump: "hearts",
    bid: 9,
    trick: DEMO_TRICKS[2],
  },
};

export function LiveTableStrip({ lang }: { lang: Lang }) {
  const [liveMode, setLiveMode] = useState<string | null>(null);
  const [data, setData] = useState<LiveTablesPayload | null>(null);
  const [demoStep, setDemoStep] = useState(2);

  useEffect(() => {
    const raw = new URLSearchParams(window.location.search).get("live");
    const mode = raw === "demo" || raw === "off" || raw === "always" ? raw : null;
    setLiveMode(mode);

    if (mode === "demo") {
      setData(DEMO_BASE);
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      const timer = window.setInterval(() => {
        setDemoStep((s) => (s + 1) % DEMO_TRICKS.length);
      }, 2400);
      return () => window.clearInterval(timer);
    }

    if (mode === "off") return;

    let cancelled = false;

    async function load() {
      try {
        const res = await fetch("/api/live-tables", { cache: "no-store" });
        if (!res.ok) return;
        const json = (await res.json()) as LiveTablesPayload;
        if (!cancelled) setData(json);
      } catch {
        // Optional showcase: fail silently.
      }
    }

    load();
    // Poll every 12s so live table score/cards stay fresh when visible.
    const timer = window.setInterval(load, 12_000);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, []);

  if (liveMode === "off" || !data || !data.enabled) return null;

  // Strict traffic threshold: only appear once enough live tables are active (default 8+),
  // unless ?live=demo or ?live=always is explicitly passed for previewing.
  const hasTraffic = data.playingTables >= data.minTables;
  const forceShow =
    liveMode === "demo" || (liveMode === "always" && data.playingTables > 0);

  if (!hasTraffic && !forceShow) {
    return null;
  }

  const c = COPY[lang].live;
  const match: FeaturedLiveTable | null =
    liveMode === "demo" && data.featuredTable
      ? { ...data.featuredTable, trick: DEMO_TRICKS[demoStep] }
      : data.featuredTable;

  const tablesWord =
    data.playingTables === 1 ? c.tablesSingular : c.tablesPlural;

  return (
    <section className={styles.liveSection} aria-label={c.badge}>
      <div className={styles.liveWrap}>
        <div className={styles.liveDeck}>
          {/* Left: Live traffic summary + anonymous 4-human match scoreboard */}
          <div className={styles.liveInfo}>
            <div className={styles.liveEyebrow}>
              <span className={styles.liveDot} aria-hidden="true" />
              <span className={styles.liveWord}>{c.badge}</span>
              <span className={styles.liveCount}>
                <strong>{data.playingTables}</strong> {tablesWord}
              </span>
              {data.humansOnline >= 4 && (
                <span className={styles.liveCountMuted}>
                  · <strong>{data.humansOnline}</strong> {c.playersLabel}
                </span>
              )}
            </div>

            {match && (
              <div className={styles.liveMatchBox}>
                <div className={styles.liveMetaLine}>
                  <span className={styles.liveMatchTitle}>{c.featuredLabel}</span>
                  <span className={styles.liveRuleTag}>
                    {match.ruleSet === "louisiana"
                      ? c.rules.louisiana
                      : c.rules.finnish}
                  </span>
                  <span className={styles.liveHandMeta}>
                    {c.handLabel} {match.hand}
                  </span>
                  {match.bid && (
                    <span className={styles.liveBidChip}>
                      {c.bidLabel} {match.bid}
                      {match.trump && (
                        <span
                          className={
                            isRedSuit(match.trump)
                              ? styles.suitInlineRed
                              : styles.suitInlineDark
                          }
                        >
                          {" "}
                          {suitGlyph(match.trump)}
                        </span>
                      )}
                    </span>
                  )}
                </div>

                {/* Anonymous partnerships — zero usernames exposed */}
                <div className={styles.liveScoreRow}>
                  <div className={styles.liveTeamBlock}>
                    <span className={styles.liveTeamLabel}>
                      <i className={`${styles.pairDot} ${styles.pairUs}`} aria-hidden="true" />
                      {c.northSouth}
                    </span>
                    <span className={styles.liveTeamPts}>{match.scores.ns}</span>
                  </div>

                  <span className={styles.liveVs}>{c.toWin}</span>

                  <div className={`${styles.liveTeamBlock} ${styles.liveTeamBlockRight}`}>
                    <span className={styles.liveTeamPts}>{match.scores.ew}</span>
                    <span className={styles.liveTeamLabel}>
                      {c.eastWest}
                      <i className={`${styles.pairDot} ${styles.pairThem}`} aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right: Miniature blue-felt oval table showing live trick cards (no usernames) */}
          {match && (
            <div className={styles.miniTableWrap} aria-hidden="true">
              <div className={styles.miniRail}>
                <div className={styles.miniFelt}>
                  <div className={styles.miniCloth} />

                  {/* Four anonymous seat dots around the oval */}
                  <span className={`${styles.miniSeat} ${styles.miniSeatN} ${styles.miniSeatUs}`}>
                    {c.seatShort.n}
                  </span>
                  <span className={`${styles.miniSeat} ${styles.miniSeatS} ${styles.miniSeatUs}`}>
                    {c.seatShort.s}
                  </span>
                  <span className={`${styles.miniSeat} ${styles.miniSeatW} ${styles.miniSeatThem}`}>
                    {c.seatShort.w}
                  </span>
                  <span className={`${styles.miniSeat} ${styles.miniSeatE} ${styles.miniSeatThem}`}>
                    {c.seatShort.e}
                  </span>

                  {/* Center trump mark */}
                  {match.trump && (
                    <span
                      className={`${styles.miniTrump} ${
                        isRedSuit(match.trump) ? styles.miniTrumpRed : ""
                      }`}
                    >
                      {suitGlyph(match.trump)}
                    </span>
                  )}

                  {/* Played trick cards if available, otherwise clean face-down dealt hands */}
                  {match.trick ? (
                    <>
                      {match.trick.north && (
                        <div
                          key={`n-${match.trick.north.rank}-${match.trick.north.suit}`}
                          className={`${styles.miniSlot} ${styles.miniSlotN}`}
                        >
                          <MiniPlayingCard card={match.trick.north} className={styles.miniCardSvg} />
                        </div>
                      )}
                      {match.trick.east && (
                        <div
                          key={`e-${match.trick.east.rank}-${match.trick.east.suit}`}
                          className={`${styles.miniSlot} ${styles.miniSlotE}`}
                        >
                          <MiniPlayingCard card={match.trick.east} className={styles.miniCardSvg} />
                        </div>
                      )}
                      {match.trick.south && (
                        <div
                          key={`s-${match.trick.south.rank}-${match.trick.south.suit}`}
                          className={`${styles.miniSlot} ${styles.miniSlotS}`}
                        >
                          <MiniPlayingCard card={match.trick.south} className={styles.miniCardSvg} />
                        </div>
                      )}
                      {match.trick.west && (
                        <div
                          key={`w-${match.trick.west.rank}-${match.trick.west.suit}`}
                          className={`${styles.miniSlot} ${styles.miniSlotW}`}
                        >
                          <MiniPlayingCard card={match.trick.west} className={styles.miniCardSvg} />
                        </div>
                      )}
                    </>
                  ) : (
                    <>
                      <div className={`${styles.miniSlot} ${styles.miniSlotN}`}>
                        <MiniCardBack className={styles.miniCardSvg} />
                      </div>
                      <div className={`${styles.miniSlot} ${styles.miniSlotE}`}>
                        <MiniCardBack className={styles.miniCardSvg} />
                      </div>
                      <div className={`${styles.miniSlot} ${styles.miniSlotS}`}>
                        <MiniCardBack className={styles.miniCardSvg} />
                      </div>
                      <div className={`${styles.miniSlot} ${styles.miniSlotW}`}>
                        <MiniCardBack className={styles.miniCardSvg} />
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
