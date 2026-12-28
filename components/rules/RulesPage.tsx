import { SiteHeader } from "@/components/SiteHeader";
import { RULES_HREF, type Lang } from "@/components/home/config";
import { StoreButtons } from "@/components/home/StoreButtons";
import { TrumpRow } from "@/components/home/TrumpRow";
import { RULES_COPY } from "./copy";
import { linked } from "./CousinPage";
import { TrickQuiz } from "./TrickQuiz";
import site from "../site.module.css";
import styles from "./rules.module.css";

export function RulesPage({ lang }: { lang: Lang }) {
  const c = RULES_COPY[lang];

  return (
    <div lang={lang} data-page="" className={site.page}>
      <div className={site.cloth}>
        <SiteHeader lang={lang} twin={RULES_HREF[lang === "sv" ? "en" : "sv"]} />
        <div className={`${site.wrap} ${styles.hero}`}>
          <h1 className={styles.title}>{c.title}</h1>
          <p className={styles.hook}>{c.hook}</p>
        </div>
      </div>

      <section className={`${site.wrap} ${styles.section}`}>
        <h2 className={site.h2}>{c.ladder.heading}</h2>
        <TrumpRow lang={lang} label={c.ladder.heading} />
        <p className={`${site.text} ${styles.measure} ${styles.after}`}>{c.ladder.wrongFiveNote}</p>
        <p className={`${site.text} ${styles.measure} ${styles.after}`}>{c.ladder.totalLine}</p>
      </section>

      <section className={`${site.wrap} ${styles.section}`}>
        <h2 className={site.h2}>{c.steps.heading}</h2>
        <ol className={styles.steps}>
          {c.steps.items.map((step) => (
            <li key={step.num}>
              <h3 className={styles.h3}>
                {step.num}. {step.title}
              </h3>
              <p className={`${site.text} ${styles.measure}`}>{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={`${site.wrap} ${styles.section}`}>
        <h2 className={site.h2}>{c.quiz.heading}</h2>
        <p className={`${site.text} ${styles.measure}`}>{c.quiz.lead}</p>
        <TrickQuiz lang={lang} />
      </section>

      <section className={`${site.wrap} ${styles.section}`}>
        <h2 className={site.h2}>{c.variants.heading}</h2>
        <div className={styles.columns}>
          {(["finnish", "louisiana"] as const).map((key) => {
            const v = c.variants[key];
            return (
              <div key={key} id={key}>
                <h3 className={styles.h3}>{v.title}</h3>
                <p className={site.text}>{v.tag}</p>
                <ul className={styles.list}>
                  {v.rows.map((row) => (
                    <li key={row} className={site.text}>
                      {row}
                    </li>
                  ))}
                </ul>
                {"more" in v && v.more && <p className={`${site.text} ${styles.after}`}>{linked(v.more)}</p>}
              </div>
            );
          })}
        </div>
        {c.variants.cousins && (
          <p className={`${site.text} ${styles.measure} ${styles.after}`}>{linked(c.variants.cousins)}</p>
        )}
      </section>

      <section className={`${site.wrap} ${styles.section} ${styles.cta}`}>
        <h2 className={`${site.h2} ${styles.flush}`}>{c.cta.heading}</h2>
        <p className={`${site.text} ${styles.measure}`}>{c.cta.body}</p>
        <StoreButtons lang={lang} placement="rules" />
      </section>
    </div>
  );
}
