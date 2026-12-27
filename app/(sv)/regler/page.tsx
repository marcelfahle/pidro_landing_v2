import { RulesPage } from "@/components/rules/RulesPage";
import { RULES_COPY } from "@/components/rules/copy";
import { pageMeta } from "@/lib/meta";

export const dynamic = "force-static";

export const metadata = pageMeta({ lang: "sv", path: "/regler", twin: "/how-to-play-pidro", image: "/og/rules-sv", ...RULES_COPY.sv.meta });

export default function ReglerRoute() {
  return <RulesPage lang="sv" />;
}
