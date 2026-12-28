import { CousinPage } from "@/components/rules/CousinPage";
import { CINCH } from "@/components/rules/cousins";
import { pageMeta } from "@/lib/meta";

export const dynamic = "force-static";

// English only: no Swedish twin.
export const metadata = pageMeta({ lang: "en", path: CINCH.path, image: "/og/cinch", ...CINCH.meta });

export default function CinchRoute() {
  return <CousinPage c={CINCH} />;
}
