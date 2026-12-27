import { HomeLanding } from "@/components/home/HomeLanding";
import { COPY } from "@/components/home/copy";
import { pageMeta } from "@/lib/meta";

export const dynamic = "force-static";

export const metadata = pageMeta({ lang: "sv", path: "/sv", twin: "/", ...COPY.sv.meta });

export default function SwedishHomePage() {
  return <HomeLanding lang="sv" />;
}
