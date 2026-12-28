import { CousinPage } from "@/components/rules/CousinPage";
import { PITCH } from "@/components/rules/cousins";
import { pageMeta } from "@/lib/meta";

export const dynamic = "force-static";

// English only: no Swedish twin.
export const metadata = pageMeta({ lang: "en", path: PITCH.path, image: "/og/pitch", ...PITCH.meta });

export default function PitchRoute() {
  return <CousinPage c={PITCH} />;
}
