import type { Lang } from "@/components/home/config";
import { PageTop } from "./PageTop";
import site from "./site.module.css";

// Privacy, terms, delete account and contact: the headline on the cloth, then one
// column of text on white, as on a post. `twin` is the same page in the other language.
export function TextPage({
  lang = "en",
  twin = "/sv",
  title,
  line,
  children,
}: {
  lang?: Lang;
  twin?: string;
  title: string;
  line?: string;
  children: React.ReactNode;
}) {
  return (
    <div lang={lang} data-page="" className={site.page}>
      <PageTop lang={lang} twin={twin} title={title} line={line} narrow />
      {children}
    </div>
  );
}
