import { RulesPage } from "@/components/rules/RulesPage";
import { RULES_COPY } from "@/components/rules/copy";
import { pageMeta } from "@/lib/meta";

export const dynamic = "force-static";

export const metadata = pageMeta({ lang: "en", path: "/how-to-play-pidro", twin: "/regler", image: "/og/rules-en", ...RULES_COPY.en.meta });

export default function HowToPlayRoute() {
  return <RulesPage lang="en" />;
}
