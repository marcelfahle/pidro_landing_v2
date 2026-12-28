import { CousinPage } from "@/components/rules/CousinPage";
import { CINCH } from "@/components/rules/cousins";
import { JsonLd } from "@/components/JsonLd";
import { pageMeta } from "@/lib/meta";
import { cousinGraph } from "@/lib/schema";

export const dynamic = "force-static";

// English only: no Swedish twin.
export const metadata = pageMeta({ lang: "en", path: CINCH.path, image: "/og/cinch", ...CINCH.meta });

export default function CinchRoute() {
  return (
    <>
      <JsonLd data={cousinGraph(CINCH, "cinch")} />
      <CousinPage c={CINCH} />
    </>
  );
}
