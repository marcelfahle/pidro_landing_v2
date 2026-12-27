import { HomeLanding } from "@/components/home/HomeLanding";
import { COPY } from "@/components/home/copy";
import { JsonLd } from "@/components/JsonLd";
import { pageMeta } from "@/lib/meta";
import { homeGraph } from "@/lib/schema";

export const dynamic = "force-static";

export const metadata = pageMeta({ lang: "en", path: "/", twin: "/sv", image: "/home/og-en.jpg", ...COPY.en.meta });

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeGraph("en")} />
      <HomeLanding lang="en" />
    </>
  );
}
