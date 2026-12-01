"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import logo from "@/public/logo-v3.png";
import { HERO_PLAYERS, POINT_CARDS, type Lang } from "./config";
import { COPY } from "./copy";
import { StoreButtons } from "./StoreButtons";
import styles from "./home.module.css";

export function ParlorHero({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  const [southIndex, setSouthIndex] = useState(0);
  const southCard = POINT_CARDS[southIndex];

  const rulesHref = lang === "sv" ? "/regler" : "/how-to-play-pidro";

  function dealNextCard() {
    setSouthIndex((prev) => (prev + 1) % POINT_CARDS.length);
  }

  return (
    <section className={styles.heroPoster}>
      {/* Full-bleed curved parlor table: rail, diamond blue felt, warm lamp pool */}
      <div className={styles.posterTableLayer} aria-hidden="true">
        <div className={styles.posterRail}>
          <div className={styles.posterFelt}>
            <div className={styles.posterCloth} />
            <div className={styles.posterLamp} />
            <div className={styles.posterGrain} />
          </div>
        </div>
      </div>

      {/* Unboxed floating utility links in the top-right dark space above the rail (no navbar bar) */}
      <div className={styles.cornerControls}>
        <Link href={rulesHref} className={styles.cornerLink}>
          {c.corner.rules}
        </Link>
        <Link href="/login" className={styles.cornerLink}>
          {c.corner.signIn}
        </Link>
        <nav aria-label={c.corner.langNav} className={styles.langSwitch}>
          <Link
            href="/"
            hrefLang="en"
            lang="en"
            aria-current={lang === "en" ? "true" : undefined}
            className={lang === "en" ? styles.langItemOn : styles.langItem}
          >
            EN
          </Link>
          <Link
            href="/sv"
            hrefLang="sv"
            lang="sv"
            aria-current={lang === "sv" ? "true" : undefined}
            className={lang === "sv" ? styles.langItemOn : styles.langItem}
          >
            SV
          </Link>
        </nav>
      </div>

      {/* Real consented players seated right on the viewport's curved table rail */}
      <div className={`${styles.railSeat} ${styles.railNorth}`} aria-hidden="true">
        <div className={`${styles.railAvatar} ${styles.ringUs}`}>
          <Image src={HERO_PLAYERS.north.avatar} alt="" width={68} height={68} priority />
        </div>
        <span className={styles.railName}>{HERO_PLAYERS.north.name}</span>
      </div>

      <div className={`${styles.railSeat} ${styles.railWest}`} aria-hidden="true">
        <div className={`${styles.railAvatar} ${styles.ringThem}`}>
          <Image src={HERO_PLAYERS.west.avatar} alt="" width={76} height={76} priority />
        </div>
      </div>

      <div className={`${styles.railSeat} ${styles.railEast}`} aria-hidden="true">
        <div className={`${styles.railAvatar} ${styles.ringThem}`}>
          <Image src={HERO_PLAYERS.east.avatar} alt="" width={76} height={76} priority />
        </div>
      </div>

      {/* Main poster composition sitting directly on the open felt */}
      <div className={styles.posterInner}>
        <div className={styles.posterBrand}>
          <Image
            src={logo}
            alt="Pidro"
            priority
            sizes="(max-width: 640px) 72vw, 390px"
            className={styles.posterLogo}
          />

          <h1 className={styles.posterHeadline}>
            <span>{c.hero.line1}</span>{" "}
            <span className={styles.posterGold}>{c.hero.line2}</span>
          </h1>

          <StoreButtons lang={lang} placement="hero" />

          <p className={styles.posterFoot}>
            <span>{c.hero.storeLine}</span>{" "}
            <span className={styles.posterFootSoft}>{c.hero.returningLine}</span>
          </p>
        </div>

        {/* Giant vectorized trump cards resting directly on the same blue felt (no box!) */}
        <div className={styles.posterCards}>
          <button
            type="button"
            className={styles.trickCluster}
            onClick={dealNextCard}
            aria-label={`${c.hero.cardLabels[southCard.id].name} (${c.hero.cardLabels[southCard.id].pts})`}
          >
            <span className={`${styles.feltCard} ${styles.feltCardN}`}>
              <Image src="/home/cards/hearts_11.svg" alt="" width={210} height={291} unoptimized priority />
            </span>
            <span className={`${styles.feltCard} ${styles.feltCardW}`}>
              <Image src="/home/cards/hearts_5.svg" alt="" width={210} height={291} unoptimized priority />
            </span>
            <span className={`${styles.feltCard} ${styles.feltCardE}`}>
              <Image src="/home/cards/hearts_10.svg" alt="" width={210} height={291} unoptimized priority />
            </span>
            <span key={southCard.id} className={`${styles.feltCard} ${styles.feltCardS}`}>
              <Image src={southCard.src} alt="" width={224} height={311} unoptimized priority />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
