import { CousinPage } from "@/components/rules/CousinPage";
import { LOUISIANA } from "@/components/rules/louisiana";
import { pageMeta } from "@/lib/meta";

export const dynamic = "force-static";

// English only: no Swedish twin.
export const metadata = pageMeta({ lang: "en", path: LOUISIANA.path, image: "/og/louisiana", ...LOUISIANA.meta });

export default function LouisianaRoute() {
  return <CousinPage c={LOUISIANA} />;
}
