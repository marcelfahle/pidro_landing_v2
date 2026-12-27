import { HomeLanding } from "@/components/home/HomeLanding";
import { COPY } from "@/components/home/copy";
import { pageMeta } from "@/lib/meta";

export const dynamic = "force-static";

export const metadata = pageMeta({ lang: "en", path: "/", twin: "/sv", image: "/home/og-en.jpg", ...COPY.en.meta });

export default function HomePage() {
  return <HomeLanding lang="en" />;
}
