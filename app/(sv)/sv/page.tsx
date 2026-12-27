import { HomeLanding } from "@/components/home/HomeLanding";
import { COPY } from "@/components/home/copy";
import { JsonLd } from "@/components/JsonLd";
import { pageMeta } from "@/lib/meta";
import { homeGraph } from "@/lib/schema";

export const dynamic = "force-static";

export const metadata = pageMeta({ lang: "sv", path: "/sv", twin: "/", image: "/home/og-sv.jpg", ...COPY.sv.meta });

export default function SwedishHomePage() {
  return (
    <>
      <JsonLd data={homeGraph("sv")} />
      <HomeLanding lang="sv" />
    </>
  );
}
