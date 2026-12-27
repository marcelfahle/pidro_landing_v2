import { HomeLanding } from "@/components/home/HomeLanding";
import { COPY } from "@/components/home/copy";
import { pageMeta } from "@/lib/meta";

export const dynamic = "force-static";

export const metadata = pageMeta({ lang: "sv", path: "/sv", twin: "/", image: "/home/og-sv.jpg", ...COPY.sv.meta });

export default function SwedishHomePage() {
  return <HomeLanding lang="sv" />;
}
