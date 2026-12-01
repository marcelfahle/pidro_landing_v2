"use client";

import { useState } from "react";
import Image from "next/image";
import { SHOTS, type Lang } from "./config";
import { COPY, type ReelId } from "./copy";
import styles from "./home.module.css";

const REEL_ORDER: ReelId[] = [
  "table",
  "friends",
  "rules",
  "bots",
  "league",
  "veteran",
];

export function GameReel({ lang }: { lang: Lang }) {
  const [activeId, setActiveId] = useState<ReelId>("table");
  const [uprightTable, setUprightTable] = useState(false);

  const c = COPY[lang].reel;
  const shots = SHOTS[lang];

  const activeIndex = REEL_ORDER.indexOf(activeId);

  function selectSlide(id: ReelId) {
    setActiveId(id);
    if (id !== "table") setUprightTable(false);
  }

  function step(delta: number) {
    const next = (activeIndex + delta + REEL_ORDER.length) % REEL_ORDER.length;
    selectSlide(REEL_ORDER[next]);
  }

  function getImage(id: ReelId) {
    switch (id) {
      case "table":
        return uprightTable ? shots.tableUpright : shots.tableSide;
      case "friends":
        return shots.friends;
      case "rules":
        return shots.lobby;
      case "bots":
        return shots.bots;
      case "league":
        return shots.league;
      case "veteran":
        return shots.profile;
    }
  }

  const currentImg = getImage(activeId);
  const isWide =
    (activeId === "table" && !uprightTable) || activeId === "bots";
  const currentItem = c.items[activeId];
  const currentAlt =
    activeId === "table" && uprightTable ? c.uprightAlt : currentItem.alt;

  return (
    <section className={styles.reelSection} aria-labelledby="reel-heading">
      <div className={styles.reelInner}>
        <div className={styles.reelTop}>
          <h2 id="reel-heading" className={styles.reelHeading}>
            {c.heading}
          </h2>

          <div className={styles.reelTabs} role="tablist" aria-label={c.heading}>
            {REEL_ORDER.map((id) => {
              const on = id === activeId;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  className={`${styles.reelTab} ${on ? styles.reelTabOn : ""}`}
                  onClick={() => selectSlide(id)}
                >
                  {c.items[id].tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Big clean game-viewer stage */}
        <div className={styles.reelStageWrap}>
          <button
            type="button"
            className={`${styles.reelArrow} ${styles.reelArrowPrev}`}
            onClick={() => step(-1)}
            aria-label={c.prev}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M15 5 8 12l7 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className={styles.reelStage}>
            <div
              className={`${styles.reelBezel} ${
                isWide ? styles.reelBezelWide : styles.reelBezelTall
              }`}
            >
              <div className={styles.reelScreen}>
                <Image
                  key={`${lang}-${activeId}-${uprightTable ? "up" : "side"}`}
                  src={currentImg}
                  alt={currentAlt}
                  sizes={
                    isWide
                      ? "(max-width: 900px) 92vw, 840px"
                      : "(max-width: 900px) 76vw, 320px"
                  }
                  className={styles.reelShot}
                />
              </div>
            </div>
          </div>

          <button
            type="button"
            className={`${styles.reelArrow} ${styles.reelArrowNext}`}
            onClick={() => step(1)}
            aria-label={c.next}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="m9 5 7 7-7 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* One plain caption line + optional upright toggle when viewing The table */}
        <div className={styles.reelCaptionBar}>
          <p className={styles.reelCaption} aria-live="polite">
            {currentItem.caption}
          </p>

          {activeId === "table" && (
            <button
              type="button"
              className={styles.turnBtn}
              onClick={() => setUprightTable((v) => !v)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path d="M10 18h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span>{uprightTable ? c.turnBack : c.turnPhone}</span>
            </button>
          )}
        </div>

        {/* Filmstrip thumbnails so visitors can see all real screens at a glance */}
        <div className={styles.thumbStrip} aria-hidden="true">
          {REEL_ORDER.map((id) => {
            const on = id === activeId;
            const thumbImg =
              id === "table"
                ? shots.tableSide
                : id === "friends"
                  ? shots.friends
                  : id === "rules"
                    ? shots.lobby
                    : id === "bots"
                      ? shots.bots
                      : id === "league"
                        ? shots.league
                        : shots.profile;
            return (
              <button
                key={id}
                type="button"
                tabIndex={-1}
                className={`${styles.thumb} ${on ? styles.thumbOn : ""}`}
                onClick={() => selectSlide(id)}
              >
                <Image
                  src={thumbImg}
                  alt=""
                  sizes="150px"
                  className={styles.thumbImg}
                />
                <span className={styles.thumbLabel}>{c.items[id].tab}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
