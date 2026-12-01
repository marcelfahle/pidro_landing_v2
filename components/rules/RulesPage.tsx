"use client";

import { useState } from "react";
import Link from "next/link";
import type { CardSuit, LiveCard } from "@/app/api/live-tables/route";
import type { Lang } from "@/components/home/config";
import { bree, nunito } from "@/components/home/fonts";
import {
  isRedSuit,
  MiniPlayingCard,
  suitGlyph,
} from "@/components/home/MiniPlayingCard";
import { StoreButtons } from "@/components/home/StoreButtons";
import { RULES_COPY } from "./copy";
import styles from "./rules.module.css";

const SUITS: CardSuit[] = ["hearts", "diamonds", "spades", "clubs"];

const PARTNER_SUIT: Record<CardSuit, CardSuit> = {
  hearts: "diamonds",
  diamonds: "hearts",
  spades: "clubs",
  clubs: "spades",
};

interface LadderEntry {
  card: LiveCard;
  points: number;
  kind?: "right5" | "wrong5";
}

function buildTrumpLadder(trump: CardSuit): LadderEntry[] {
  const wrongSuit = PARTNER_SUIT[trump];
  return [
    { card: { rank: 14, suit: trump }, points: 1 },
    { card: { rank: 13, suit: trump }, points: 0 },
    { card: { rank: 12, suit: trump }, points: 0 },
    { card: { rank: 11, suit: trump }, points: 1 },
    { card: { rank: 10, suit: trump }, points: 1 },
    { card: { rank: 9, suit: trump }, points: 0 },
    { card: { rank: 8, suit: trump }, points: 0 },
    { card: { rank: 7, suit: trump }, points: 0 },
    { card: { rank: 6, suit: trump }, points: 0 },
    { card: { rank: 5, suit: trump }, points: 5, kind: "right5" },
    { card: { rank: 5, suit: wrongSuit }, points: 5, kind: "wrong5" },
    { card: { rank: 4, suit: trump }, points: 0 },
    { card: { rank: 3, suit: trump }, points: 0 },
    { card: { rank: 2, suit: trump }, points: 1 },
  ];
}

const QUIZ_CARDS: Array<{
  id: string;
  pos: "north" | "east" | "south" | "west";
  card: LiveCard;
  wins: boolean;
}> = [
  { id: "ten", pos: "north", card: { rank: 10, suit: "hearts" }, wins: false },
  { id: "wrong5", pos: "west", card: { rank: 5, suit: "diamonds" }, wins: false },
  { id: "jack", pos: "east", card: { rank: 11, suit: "hearts" }, wins: true },
  { id: "deuce", pos: "south", card: { rank: 2, suit: "hearts" }, wins: false },
];

export function RulesPage({ lang }: { lang: Lang }) {
  const c = RULES_COPY[lang];
  const [trump, setTrump] = useState<CardSuit>("hearts");
  const [pickedQuizId, setPickedQuizId] = useState<string | null>(null);

  const wrongSuit = PARTNER_SUIT[trump];
  const ladder = buildTrumpLadder(trump);
  const homeHref = lang === "sv" ? "/sv" : "/";
  const contactHref = lang === "sv" ? "/kontakt" : "/contact";

  const pickedCard = QUIZ_CARDS.find((q) => q.id === pickedQuizId);

  return (
    <div
      lang={lang}
      data-rules-page=""
      className={`${styles.page} ${bree.variable} ${nunito.variable}`}
    >
      {/* Clean floating top row (zero navbar bar) */}
      <div className={styles.topRow}>
        <Link href={homeHref} className={styles.backLink}>
          <span aria-hidden="true">←</span>
          <span>{c.backHome}</span>
        </Link>

        <div className={styles.topRight}>
          <Link href={contactHref} className={styles.topLink}>
            {c.contact}
          </Link>
          <nav aria-label="Language" className={styles.langSwitch}>
            <Link
              href="/how-to-play-pidro"
              aria-current={lang === "en" ? "true" : undefined}
              className={lang === "en" ? styles.langOn : styles.langOff}
            >
              EN
            </Link>
            <Link
              href="/regler"
              aria-current={lang === "sv" ? "true" : undefined}
              className={lang === "sv" ? styles.langOn : styles.langOff}
            >
              SV
            </Link>
          </nav>
        </div>
      </div>

      {/* Hero hook */}
      <header className={styles.hero}>
        <h1 className={styles.title}>{c.title}</h1>
        <p className={styles.hook}>{c.hook}</p>
      </header>

      {/* 1. Interactive 14-Card Trump Ladder */}
      <section className={styles.ladderSection} aria-labelledby="ladder-heading">
        <div className={styles.inner}>
          <div className={styles.ladderHeader}>
            <div>
              <h2 id="ladder-heading" className={styles.sectionHeading}>
                {c.ladder.heading}
              </h2>
              <p className={styles.ladderPrompt}>{c.ladder.prompt}</p>
            </div>

            <div className={styles.suitPicker} role="group" aria-label={c.ladder.prompt}>
              {SUITS.map((s) => {
                const on = s === trump;
                return (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={on}
                    className={`${styles.suitBtn} ${on ? styles.suitBtnOn : ""}`}
                    onClick={() => setTrump(s)}
                  >
                    <span
                      className={isRedSuit(s) ? styles.suitRed : styles.suitDark}
                      aria-hidden="true"
                    >
                      {suitGlyph(s)}
                    </span>
                    <span>{c.ladder.suits[s]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className={styles.ladderGrid}>
            {ladder.map((item, idx) => {
              const isPoint = item.points > 0;
              const isWrong = item.kind === "wrong5";
              const isRight = item.kind === "right5";
              return (
                <div
                  key={`${item.card.suit}-${item.card.rank}`}
                  className={`${styles.ladderSlot} ${
                    isPoint ? styles.ladderPoint : styles.ladderPlain
                  } ${isWrong ? styles.ladderWrong5 : ""}`}
                >
                  {idx === 0 && (
                    <span className={styles.rankEdge}>{c.ladder.highest}</span>
                  )}
                  {idx === ladder.length - 1 && (
                    <span className={styles.rankEdge}>{c.ladder.lowest}</span>
                  )}
                  {isRight && (
                    <span className={styles.fiveTag}>{c.ladder.rightFive}</span>
                  )}
                  {isWrong && (
                    <span className={styles.wrongFiveTag}>{c.ladder.wrongFive}</span>
                  )}

                  <MiniPlayingCard card={item.card} className={styles.ladderCard} />

                  <span
                    className={`${styles.pointBadge} ${
                      item.points === 5
                        ? styles.pointFive
                        : item.points === 1
                          ? styles.pointOne
                          : styles.pointZero
                    }`}
                  >
                    {item.points === 5
                      ? c.ladder.ptsFive
                      : item.points === 1
                        ? c.ladder.ptsOne
                        : "·"}
                  </span>
                </div>
              );
            })}
          </div>

          <div className={styles.wrongFiveCallout}>
            <p className={styles.wrongFiveText}>
              {c.ladder.wrongFiveNote(c.ladder.suits[trump], c.ladder.suits[wrongSuit])}
            </p>
            <p className={styles.totalLine}>{c.ladder.totalLine}</p>
          </div>
        </div>
      </section>

      {/* 2. One Hand in Four Steps (Warm Ivory Booklet) */}
      <section className={styles.stepsSection} aria-labelledby="steps-heading">
        <div className={styles.inner}>
          <div className={styles.ivorySheet}>
            <span className={styles.cornerTop} aria-hidden="true">
              <span>5</span>
              <span>♥</span>
            </span>
            <span className={styles.cornerBottom} aria-hidden="true">
              <span>5</span>
              <span>♥</span>
            </span>

            <h2 id="steps-heading" className={styles.ivoryHeading}>
              {c.steps.heading}
            </h2>

            <ol className={styles.stepList}>
              {c.steps.items.map((step) => (
                <li key={step.num} className={styles.stepItem}>
                  <span className={styles.stepNum} aria-hidden="true">
                    {step.num}
                  </span>
                  <div>
                    <h3 className={styles.stepTitle}>{step.title}</h3>
                    <p className={styles.stepBody}>{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 3. Interactive 1-Trick Practice */}
      <section className={styles.quizSection} aria-labelledby="quiz-heading">
        <div className={styles.inner}>
          <div className={styles.quizLayout}>
            <div className={styles.quizText}>
              <span className={styles.trumpChip}>{c.quiz.trumpBadge}</span>
              <h2 id="quiz-heading" className={styles.sectionHeading}>
                {c.quiz.heading}
              </h2>
              <p className={styles.quizLead}>{c.quiz.lead}</p>

              {pickedCard ? (
                <div className={styles.quizFeedback} role="status">
                  <p
                    className={
                      pickedCard.wins ? styles.quizRight : styles.quizWrong
                    }
                  >
                    {pickedCard.wins ? c.quiz.correctTitle : c.quiz.wrongTitle}
                  </p>
                  <p className={styles.quizExplain}>{c.quiz.explanation}</p>
                  <button
                    type="button"
                    className={styles.quizReset}
                    onClick={() => setPickedQuizId(null)}
                  >
                    {c.quiz.tryAgain}
                  </button>
                </div>
              ) : (
                <p className={styles.quizPrompt}>{c.quiz.prompt}</p>
              )}
            </div>

            <div className={styles.quizTableWrap}>
              <div className={styles.quizRail}>
                <div className={styles.quizFelt}>
                  <div className={styles.quizCloth} aria-hidden="true" />
                  <span className={styles.quizCenterHeart} aria-hidden="true">
                    ♥
                  </span>

                  {QUIZ_CARDS.map((q) => {
                    const isPicked = pickedQuizId === q.id;
                    const showWinner = pickedQuizId !== null && q.wins;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => setPickedQuizId(q.id)}
                        className={`${styles.quizCardBtn} ${
                          styles[`quizPos_${q.pos}`]
                        } ${showWinner ? styles.quizWinner : ""} ${
                          isPicked && !q.wins ? styles.quizMiss : ""
                        }`}
                        aria-label={`${c.quiz.seatLabels[q.pos]}: ${q.card.rank} of ${q.card.suit}`}
                      >
                        <MiniPlayingCard card={q.card} className={styles.quizCardSvg} />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Finnish vs. Louisiana Rules */}
      <section className={styles.variantsSection} aria-labelledby="variants-heading">
        <div className={styles.inner}>
          <h2 id="variants-heading" className={styles.sectionHeading}>
            {c.variants.heading}
          </h2>

          <div className={styles.variantGrid}>
            <article className={styles.variantCard}>
              <p className={styles.variantTag}>{c.variants.finnish.tag}</p>
              <h3 className={styles.variantTitle}>{c.variants.finnish.title}</h3>
              <ul className={styles.variantList}>
                {c.variants.finnish.rows.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </article>

            <article className={styles.variantCard}>
              <p className={styles.variantTag}>{c.variants.louisiana.tag}</p>
              <h3 className={styles.variantTitle}>{c.variants.louisiana.title}</h3>
              <ul className={styles.variantList}>
                {c.variants.louisiana.rows.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* 5. Closing CTA */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaInner}>
          <h2 className={styles.ctaHeading}>{c.cta.heading}</h2>
          <p className={styles.ctaBody}>{c.cta.body}</p>
          <StoreButtons lang={lang} placement="rules" centered />
        </div>
      </section>
    </div>
  );
}
