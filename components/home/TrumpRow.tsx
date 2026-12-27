import Image from "next/image";
import { cardSrc, TRUMPS, type Lang } from "./config";
import { cardName } from "./copy";
import styles from "../site.module.css";

// The fourteen trumps when hearts are named, high to low, with the points under them.
export function TrumpRow({ lang, label }: { lang: Lang; label: string }) {
  return (
    <div className={styles.trumps} tabIndex={0} role="region" aria-label={label}>
      <ol className={styles.trumpRow}>
        {TRUMPS.map(([id, points]) => (
          <li key={id}>
            <Image src={cardSrc(id)} alt={cardName(lang, id)} width={336} height={466} unoptimized className={styles.card} />
            <span className={styles.points}>{points || ""}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
