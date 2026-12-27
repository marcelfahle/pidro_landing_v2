import { RulesPage } from "@/components/rules/RulesPage";
import { RULES_COPY } from "@/components/rules/copy";
import { JsonLd } from "@/components/JsonLd";
import { pageMeta } from "@/lib/meta";
import { rulesGraph } from "@/lib/schema";

export const dynamic = "force-static";

export const metadata = pageMeta({ lang: "en", path: "/how-to-play-pidro", twin: "/regler", image: "/og/rules-en", ...RULES_COPY.en.meta });

export default function HowToPlayRoute() {
  return (
    <>
      <JsonLd data={rulesGraph("en")} />
      <RulesPage lang="en" />
    </>
  );
}
