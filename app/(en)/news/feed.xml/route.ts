import { atomFeed } from "@/lib/feed";

export const revalidate = 300;

export function GET() {
  return atomFeed("en");
}
