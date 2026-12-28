import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { cardSrc, HOME_HREF } from "@/components/home/config";
import { cardName } from "@/components/home/copy";
import { StoreButtons } from "@/components/home/StoreButtons";
import { TrumpRow } from "@/components/home/TrumpRow";
import type { Block, CousinCopy } from "./cousins";
import site from "../site.module.css";
import styles from "./rules.module.css";

// Text with [links](/path) and cards such as A♥: red hearts and diamonds, and
// every suit drawn as text, never as an emoji.
export function linked(text: string) {
  return text.split(/(\[[^\]]+\]\([^)]+\)|[♥♦♠♣])/).map((part, i) => {
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (link) {
      const [, label, href] = link;
      return href.startsWith("/") ? (
        <Link key={i} href={href}>
          {label}
        </Link>
      ) : (
        <a key={i} href={href}>
          {label}
        </a>
      );
    }
    if (part === "♥" || part === "♦") {
      return (
        <span key={i} className={styles.red}>
          {`${part}\uFE0E`}
        </span>
      );
    }
    if (part === "♠" || part === "♣") return `${part}\uFE0E`;
    return part;
  });
}

function Blocks({ blocks }: { blocks: Block[] }) {
  return blocks.map((block, i) => {
    if (typeof block === "string") {
      return (
        <p key={i} className={`${site.text} ${styles.measure} ${styles.para}`}>
          {block.startsWith("Example. ") ? (
            <>
              <strong>Example.</strong> {linked(block.slice(9))}
            </>
          ) : (
            linked(block)
          )}
        </p>
      );
    }
    if ("h3" in block) {
      return (
        <h3 key={i} id={block.id} className={`${styles.h3} ${styles.sub}`}>
          {block.h3}
        </h3>
      );
    }
    if ("list" in block) {
      return (
        <ul key={i} className={`${styles.list} ${styles.measure}`}>
          {block.list.map((item) => (
            <li key={item} className={site.text}>
              {linked(item)}
            </li>
          ))}
        </ul>
      );
    }
    if ("steps" in block) {
      return (
        <ol key={i} className={styles.steps}>
          {block.steps.map((step, n) => (
            <li key={step.title}>
              <h3 className={styles.h3}>
                {n + 1}. {step.title}
              </h3>
              <Blocks blocks={step.body} />
            </li>
          ))}
        </ol>
      );
    }
    if ("table" in block) {
      const { caption, head, rows } = block.table;
      // A table wider than a phone shows each row as a block on one.
      const stack = head.length > 4 ? styles.stack : "";
      return (
        <div key={i} className={`${styles.table} ${stack}`} tabIndex={0} role="region" aria-label={caption}>
          <table>
            <caption>{caption}</caption>
            <thead>
              <tr>
                {head.map((cell) => (
                  <th key={cell} scope="col">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, c) =>
                    c === 0 ? (
                      <th key={c} scope="row">
                        {linked(cell)}
                      </th>
                    ) : (
                      <td key={c} data-label={head[c]}>
                        {linked(cell)}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
    if ("cards" in block) {
      return (
        <ul key={i} className={styles.cardRow} aria-label={block.label}>
          {block.cards.map(([id, label]) => (
            <li key={id}>
              <Image src={cardSrc(id)} alt={cardName("en", id)} width={336} height={466} unoptimized className={site.card} />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      );
    }
    return <TrumpRow key={i} lang="en" label={block.trumps} />;
  });
}

// The rules of Pitch, Cinch or Louisiana Pedro, in the look of the Pidro rules. English
// only: the language link goes to the Swedish home page.
export function CousinPage({ c }: { c: CousinCopy }) {
  return (
    <div lang="en" data-page="" className={site.page}>
      <div className={site.cloth}>
        <SiteHeader lang="en" twin={HOME_HREF.sv} />
        <div className={`${site.wrap} ${styles.hero}`}>
          <h1 className={styles.title}>{c.title}</h1>
          <p className={styles.hook}>{c.hook}</p>
          {c.lead.map((p) => (
            <p key={p} className={`${site.text} ${styles.measure} ${styles.para}`}>
              {p}
            </p>
          ))}
        </div>
      </div>

      {c.sections.map((section) => (
        <section key={section.id} id={section.id} className={`${site.wrap} ${styles.section}`}>
          <h2 className={site.h2}>{section.heading}</h2>
          <Blocks blocks={section.blocks} />
        </section>
      ))}

      <section className={`${site.wrap} ${styles.section} ${styles.cta} ${styles.open}`}>
        <h2 className={`${site.h2} ${styles.flush}`}>{c.cta.heading}</h2>
        <p className={`${site.text} ${styles.measure}`}>{linked(c.cta.body)}</p>
        <StoreButtons lang="en" placement="rules" />
      </section>

      <section className={`${site.wrap} ${styles.section} ${styles.end}`}>
        <h2 className={site.h2}>{c.further.heading}</h2>
        <Blocks blocks={c.further.body} />
      </section>
    </div>
  );
}
