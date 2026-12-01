import type { Metadata } from "next";
import { RulesPage } from "@/components/rules/RulesPage";
import { RULES_COPY } from "@/components/rules/copy";

export const dynamic = "force-static";

const c = RULES_COPY.sv.meta;

export const metadata: Metadata = {
  title: c.title,
  description: c.description,
  alternates: {
    canonical: "/regler",
    languages: {
      en: "/how-to-play-pidro",
      sv: "/regler",
    },
  },
};

export default function ReglerRoute() {
  return <RulesPage lang="sv" />;
}
