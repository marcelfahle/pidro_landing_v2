import type { Lang } from "@/components/home/config";
import { crumbs, graph } from "@/lib/schema";
import { JsonLd } from "./JsonLd";
import { PageTop } from "./PageTop";
import site from "./site.module.css";

// Privacy, terms, delete account and contact: the headline on the cloth, then one
// column of text on white, as on a post. `twin` is the same page in the other language,
// `crumb` the page's name in the breadcrumbs, if it is not the headline.
export function TextPage({
  lang = "en",
  path,
  twin = "/sv",
  title,
  crumb = title,
  line,
  children,
}: {
  lang?: Lang;
  path: string;
  twin?: string;
  title: string;
  crumb?: string;
  line?: string;
  children: React.ReactNode;
}) {
  return (
    <div lang={lang} data-page="" className={site.page}>
      <JsonLd data={graph(crumbs(lang, [[crumb, path]]))} />
      <PageTop lang={lang} twin={twin} title={title} line={line} narrow />
      {children}
    </div>
  );
}
