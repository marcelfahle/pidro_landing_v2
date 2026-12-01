import Image from "next/image";
import Link from "next/link";
import { POINT_CARDS, type Lang } from "./config";
import { COPY } from "./copy";
import { bree, nunito } from "./fonts";
import { ParlorHero } from "./ParlorHero";
import { LiveTableStrip } from "./LiveTableStrip";
import { GameReel } from "./GameReel";
import { StoreButtons } from "./StoreButtons";
import styles from "./home.module.css";

export function HomeLanding({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  const rulesHref = lang === "sv" ? "/regler" : "/how-to-play-pidro";
  const contactHref = lang === "sv" ? "/kontakt" : "/contact";

  return (
    <div
      lang={lang}
      data-home-page=""
      className={`${styles.page} ${bree.variable} ${nunito.variable}`}
    >
      {/* ACT 1: Full-bleed curved blue-felt card table poster (no navbar bar) */}
      <ParlorHero lang={lang} />

      {/* OPTIONAL LIVE MINI-TABLE: Renders null below 8 playing tables (preview via ?live=demo) */}
      <LiveTableStrip lang={lang} />

      {/* ACT 2: Big game screenshot gallery */}
      <GameReel lang={lang} />

      {/* ACT 3: Folded Card-Box Almanac & Rules Leaflet (warm ivory paper + real SEO prose) */}
      <section className={styles.almanacBand} aria-labelledby="almanac-heading">
        <div className={styles.almanacWrap}>
          <article className={styles.leaflet}>
            <span className={styles.leafletIndexTop} aria-hidden="true">
              <span>5</span>
              <span>♥</span>
            </span>
            <span className={styles.leafletIndexBottom} aria-hidden="true">
              <span>5</span>
              <span>♥</span>
            </span>

            <header className={styles.leafletHead}>
              <div className={styles.leafletHeadText}>
                <h2 id="almanac-heading" className={styles.leafletTitle}>
                  {c.almanac.title}
                </h2>
                <p className={styles.leafletSub}>{c.almanac.scoringNote}</p>
              </div>

              <div className={styles.scoringRow} aria-label={c.almanac.scoringTitle}>
                {POINT_CARDS.map((card) => {
                  const meta = c.hero.cardLabels[card.id];
                  const isFive = card.points === 5;
                  return (
                    <div
                      key={card.id}
                      className={`${styles.scoreCard} ${isFive ? styles.scoreCardFive : ""}`}
                    >
                      <Image
                        src={card.src}
                        alt={meta.name}
                        width={76}
                        height={105}
                        unoptimized
                        className={styles.scoreCardImg}
                      />
                      <span className={styles.scoreCardPts}>{meta.pts}</span>
                    </div>
                  );
                })}
              </div>
            </header>

            <div className={styles.almanacGrid}>
              {c.almanac.items.map((item, i) => (
                <div key={i} className={styles.almanacEntry}>
                  <h3 className={styles.almanacQ}>{item.q}</h3>
                  <p className={styles.almanacA}>{item.a}</p>
                </div>
              ))}
            </div>

            <div className={styles.leafletFoot}>
              <Link href={rulesHref} className={styles.rulesLink}>
                <span>{c.almanac.rulesLink}</span>
                <span aria-hidden="true">→</span>
              </Link>
              <span className={styles.leafletSignOff}>
                <span aria-hidden="true">♠</span> {c.almanac.signOff}
              </span>
            </div>
          </article>
        </div>
      </section>

      {/* ACT 4: Quiet Store Closing + Clean Footer */}
      <section className={styles.closingBand} aria-label={c.closing.line}>
        <div className={styles.closingInner}>
          <p className={styles.closingLine}>{c.closing.line}</p>
          <StoreButtons lang={lang} placement="closing" centered />
          <p className={styles.closingHint}>{c.closing.updateHint}</p>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerTop}>
            <p className={styles.footerSupport}>
              {c.footer.supportPrompt}{" "}
              <Link href={contactHref}>{c.footer.supportLink}</Link>
            </p>
            <ul className={styles.footerLinks}>
              <li>
                <Link href={rulesHref}>{c.footer.howToPlay}</Link>
              </li>
              <li>
                <Link href="/blog">{c.footer.blog}</Link>
              </li>
              <li>
                <Link href="/changelog">{c.footer.changelog}</Link>
              </li>
              <li>
                <Link href="/login">{c.footer.signIn}</Link>
              </li>
              <li>
                <Link href="/privacy-policy">{c.footer.privacy}</Link>
              </li>
              <li>
                <Link href="/terms-of-use">{c.footer.terms}</Link>
              </li>
              <li>
                <Link href="/delete-account">{c.footer.deleteAccount}</Link>
              </li>
            </ul>
          </div>

          <div className={styles.footerBottom}>
            <p className={styles.footerLegal}>
              {c.footer.copyright} © 2016–{new Date().getFullYear()}
            </p>
            <p className={styles.footerIap}>
              {c.footer.iapLabel}:{" "}
              <Link href="/in-app-purchases-ios-en">iOS (en)</Link>
              <span aria-hidden="true"> · </span>
              <Link href="/in-app-purchases-ios-sv">iOS (sv)</Link>
              <span aria-hidden="true"> · </span>
              <Link href="/in-app-purchases-android-en">Android (en)</Link>
              <span aria-hidden="true"> · </span>
              <Link href="/in-app-purchases-android-sv">Android (sv)</Link>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
