import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import friendsEn from "@/public/home/shots/friends-table-en.png";
import friendsSv from "@/public/home/shots/friends-table-sv.png";
import lobbyEn from "@/public/home/shots/lobby-rules-en.png";
import lobbySv from "@/public/home/shots/lobby-rules-sv.png";
import { cardSrc, HOME_HREF, LESSON_HREF, LOUISIANA_HREF, RULES_HREF, type Lang } from "./config";
import { COPY } from "./copy";
import { PhoneTable } from "./PhoneTable";
import { StoreButtons } from "./StoreButtons";
import { TrumpRow } from "./TrumpRow";
import site from "../site.module.css";
import styles from "./home.module.css";

const SHOTS = {
  en: { friends: friendsEn, lobby: lobbyEn },
  sv: { friends: friendsSv, lobby: lobbySv },
};

// The three cards that lean out behind the phone.
const FAN = [
  ["hearts_14", styles.fan1],
  ["hearts_5", styles.fan2],
  ["diamonds_5", styles.fan3],
];

export function HomeLanding({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  const shots = SHOTS[lang];

  return (
    <div lang={lang} data-page="" className={site.page}>
      <div className={site.cloth}>
        <SiteHeader lang={lang} twin={HOME_HREF[lang === "sv" ? "en" : "sv"]} />
        <section className={`${site.wrap} ${styles.hero}`}>
          <div className={styles.pitch}>
            <h1 className={styles.h1}>{c.hero.title}</h1>
            <p className={styles.lead}>{c.hero.lead}</p>
            <StoreButtons lang={lang} placement="hero" />
          </div>
          <div className={styles.phoneSpot}>
            {FAN.map(([id, cls]) => (
              <Image key={id} src={cardSrc(id)} alt="" width={336} height={466} unoptimized loading="eager" fetchPriority="low" className={`${styles.fan} ${cls}`} />
            ))}
            <PhoneTable lang={lang} />
          </div>
        </section>
      </div>

      {LESSON_HREF && (
        <section className={`${site.wrap} ${styles.band} ${styles.split}`}>
          <div>
            <h2 className={site.h2}>{c.lesson.title}</h2>
            <p className={`${site.text} ${styles.gap16}`}>{c.lesson.body}</p>
            <Link href={LESSON_HREF} className={styles.bigLink}>
              {c.lesson.link}
            </Link>
          </div>
          <Link href={LESSON_HREF} aria-label={c.lesson.cardsLabel} className={styles.lessonCards}>
            {["hearts_14", "back", "back", "back", "back", "back"].map((id, i) => (
              <Image key={i} src={id === "back" ? "/home/cardback.png" : cardSrc(id)} alt="" width={336} height={466} unoptimized className={site.card} />
            ))}
          </Link>
        </section>
      )}

      <section className={styles.dark}>
        <div className={`${site.wrap} ${styles.friends}`}>
          <div>
            <h2 className={site.h2}>{c.friends.title}</h2>
            <p className={`${site.text} ${styles.strong} ${styles.gap16}`}>{c.friends.body[0]}</p>
            <p className={`${site.text} ${styles.strong}`}>{c.friends.body[1]}</p>
          </div>
          <div className={styles.twoPhones}>
            <div className={styles.phone}>
              <div className={styles.screen}>
                <Image src={shots.friends} alt={c.friends.tableAlt} sizes="(max-width: 585px) 42vw, 246px" className={styles.plate} />
              </div>
            </div>
            <div className={styles.phone}>
              <div className={styles.screen}>
                <Image src={shots.lobby} alt={c.friends.lobbyAlt} sizes="(max-width: 585px) 42vw, 246px" className={styles.plate} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`${site.wrap} ${styles.band}`}>
        <h2 className={site.h2}>{c.about.title}</h2>
        <p className={`${site.text} ${styles.measure}`}>{c.about.body}</p>
        <TrumpRow lang={lang} label={c.about.trumps} />
        <p className={`${site.text} ${styles.caption}`}>{c.about.trumps}</p>
        <div className={`${styles.columns} ${styles.rules}`}>
          {(
            [
              [c.about.finnish, RULES_HREF[lang]],
              // The Louisiana page is in English only.
              [c.about.louisiana, lang === "en" ? LOUISIANA_HREF : `${RULES_HREF[lang]}#louisiana`],
            ] as const
          ).map(([r, href]) => (
            <div key={href}>
              <h3 className={styles.h3}>{r.title}</h3>
              <p className={`${site.text} ${styles.gap10}`}>{r.body}</p>
              <Link href={href} className={styles.ruleLink}>
                {r.link}
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.grey}>
        <div className={`${site.wrap} ${styles.band}`}>
          <h2 className={`${site.h2} ${styles.faqTitle}`}>{c.faq.title}</h2>
          <div className={`${styles.columns} ${styles.faq}`}>
            {c.faq.items.map((item) => (
              <div key={item.q}>
                <h3 className={styles.q}>{item.q}</h3>
                <p className={site.text}>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={site.cloth}>
        <div className={`${site.wrap} ${styles.closing}`}>
          <h2 className={`${site.h2} ${styles.flush}`}>{c.closing}</h2>
          <StoreButtons lang={lang} placement="closing" />
        </div>
      </section>
    </div>
  );
}
