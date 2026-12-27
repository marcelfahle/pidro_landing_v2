"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { cardSrc, type Lang } from "@/components/home/config";
import { cardName } from "@/components/home/copy";
import { RULES_COPY } from "./copy";
import site from "../site.module.css";
import styles from "./rules.module.css";

// Hearts are trump. The jack of hearts wins the trick.
const TRICK = [
  ["north", "hearts_10"],
  ["west", "diamonds_5"],
  ["east", "hearts_11"],
  ["south", "hearts_2"],
] as const;
const WINNER = "hearts_11";

export function TrickQuiz({ lang }: { lang: Lang }) {
  const c = RULES_COPY[lang].quiz;
  const [picked, setPicked] = useState<string | null>(null);
  const first = useRef<HTMLButtonElement>(null);

  return (
    <>
      <div className={styles.trick}>
        {TRICK.map(([seat, id], i) => (
          <button
            key={id}
            ref={i === 0 ? first : undefined}
            type="button"
            aria-pressed={picked === id}
            aria-label={`${c.seatLabels[seat]}: ${cardName(lang, id)}`}
            className={`${styles.trickCard} ${picked && id !== WINNER ? styles.faded : ""}`}
            onClick={() => setPicked(id)}
          >
            <Image src={cardSrc(id)} alt="" width={336} height={466} unoptimized />
          </button>
        ))}
      </div>
      <div className={styles.answer}>
        <p role="status" className={styles.verdict}>
          {picked ? (picked === WINNER ? c.correctTitle : c.wrongTitle) : c.prompt}
        </p>
        {picked && (
          <>
            <p className={`${site.text} ${styles.measure}`}>{c.explanation}</p>
            <button
              type="button"
              className={styles.again}
              onClick={() => {
                setPicked(null);
                first.current?.focus();
              }}
            >
              {c.tryAgain}
            </button>
          </>
        )}
      </div>
    </>
  );
}
