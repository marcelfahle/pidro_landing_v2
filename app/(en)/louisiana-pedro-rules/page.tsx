import { CousinPage } from "@/components/rules/CousinPage";
import { LOUISIANA } from "@/components/rules/louisiana";
import { JsonLd } from "@/components/JsonLd";
import { pageMeta } from "@/lib/meta";
import { cousinGraph } from "@/lib/schema";

export const dynamic = "force-static";

// English only: no Swedish twin.
export const metadata = pageMeta({ lang: "en", path: LOUISIANA.path, image: "/og/louisiana", ...LOUISIANA.meta });

export default function LouisianaRoute() {
  return (
    <>
      <JsonLd data={cousinGraph(LOUISIANA, "louisiana")} />
      <CousinPage c={LOUISIANA} />
    </>
  );
}
