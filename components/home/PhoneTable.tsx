"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import tableEn from "@/public/home/table-en.webp";
import tableSv from "@/public/home/table-sv.webp";
import { cardSrc, type Lang } from "./config";
import { cardName, COPY, HAND, type HandCard } from "./copy";
import styles from "./home.module.css";

const PLATES = { en: tableEn, sv: tableSv };

// The app's table in a phone. Hearts are trumps, the king leads the trick, and the
// visitor plays one card from the hand. Every card gets its own answer.
export function PhoneTable({ lang }: { lang: Lang }) {
  const c = COPY[lang].phone;
  const [mine, setMine] = useState<HandCard | null>(null);
  const answer = useRef<HTMLButtonElement>(null);
  const cards = useRef<Partial<Record<HandCard, HTMLButtonElement | null>>>({});
  const last = useRef<HandCard | null>(null);
  const hand = HAND.filter((id) => id !== mine);

  // Keyboard focus follows the card: to the answer's button, then back to the card.
  useEffect(() => {
    if (mine) answer.current?.focus();
    else if (last.current) cards.current[last.current]?.focus();
  }, [mine]);

  return (
    <div className={styles.phone}>
      <div className={styles.screen}>
        <Image src={PLATES[lang]} alt={c.alt} priority fetchPriority="high" sizes="292px" className={styles.plate} />
        {HAND.map((id) => {
          const i = hand.indexOf(id);
          return (
            <button
              key={id}
              ref={(el) => {
                cards.current[id] = el;
              }}
              type="button"
              className={styles.handCard}
              style={
                id === mine
                  ? { left: "50%", top: "63.5%", width: "13.2%", zIndex: 9 }
                  : { left: `${50 + (i - (hand.length - 1) / 2) * 11.55}%`, top: "92.5%", width: "15.2%", zIndex: i + 1 }
              }
              disabled={mine !== null}
              aria-label={c.play(cardName(lang, id))}
              onClick={() => {
                last.current = id;
                setMine(id);
              }}
            >
              <Image src={cardSrc(id)} alt="" width={336} height={466} unoptimized loading="eager" />
            </button>
          );
        })}
        <div className={`${styles.say} ${mine ? styles.sayOpen : ""}`}>
          <p aria-live="polite">{mine && c.say[mine]}</p>
          {mine && (
            <button ref={answer} type="button" onClick={() => setMine(null)}>
              {mine === "hearts_14" ? c.again : c.back}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
