import { NewsList, newsMeta } from "@/components/news/News";

export const revalidate = 300;

export const metadata = newsMeta("sv");

export default function NewsRoute() {
  return <NewsList lang="sv" />;
}
