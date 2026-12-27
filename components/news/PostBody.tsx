import { Fragment, type ReactNode } from "react";
import { blocks } from "@/lib/news";

// **bold**, and https links. React escapes the rest.
const INLINE = /\*\*(.+?)\*\*|https:\/\/[^\s<>"]*[^\s<>".,;:!?)’”]/g;

function inline(text: string, key = ""): ReactNode[] {
  const out: ReactNode[] = [];
  let at = 0;
  for (const m of Array.from(text.matchAll(INLINE))) {
    out.push(text.slice(at, m.index));
    const k = `${key}${m.index}`;
    out.push(
      m[1] !== undefined ? (
        <strong key={k}>{inline(m[1], `${k}-`)}</strong>
      ) : (
        <a key={k} href={m[0]}>
          {m[0]}
        </a>
      ),
    );
    at = m.index + m[0].length;
  }
  out.push(text.slice(at));
  return out;
}

// A post's plain-text body as paragraphs, line breaks and lists.
export function PostBody({ body }: { body: string }) {
  return blocks(body).map((block, i) =>
    "list" in block ? (
      <ul key={i}>
        {block.list.map((item, j) => (
          <li key={j}>{inline(item)}</li>
        ))}
      </ul>
    ) : (
      <p key={i}>
        {block.lines.map((line, j) => (
          <Fragment key={j}>
            {j > 0 && <br />}
            {inline(line)}
          </Fragment>
        ))}
      </p>
    ),
  );
}
