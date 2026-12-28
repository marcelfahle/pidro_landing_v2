import { CousinPage } from "@/components/rules/CousinPage";
import { PITCH } from "@/components/rules/cousins";
import { JsonLd } from "@/components/JsonLd";
import { pageMeta } from "@/lib/meta";
import { cousinGraph } from "@/lib/schema";

export const dynamic = "force-static";

// English only: no Swedish twin.
export const metadata = pageMeta({ lang: "en", path: PITCH.path, image: "/og/pitch", ...PITCH.meta });

export default function PitchRoute() {
  return (
    <>
      <JsonLd data={cousinGraph(PITCH, "pitch")} />
      <CousinPage c={PITCH} />
    </>
  );
}
