import type { MetadataRoute } from "next";
import { request } from "@/lib/datocms";

export const revalidate = 3600;

const SITE = "https://www.pidro.online";

// Legal notices for the stores and the way out of a subscription: not worth finding.
const LEFT_OUT = /^\/(in-app-purchases|cancellation-survey|subscription-cancellation)/;

const FIXED = ["/", "/sv", "/how-to-play-pidro", "/regler", "/contact", "/kontakt", "/blog"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let cms: string[] = [];
  try {
    const data: any = await request({
      query: `{ allPages(first: 100) { slug } allPosts(first: 100) { slug } }`,
    });
    cms = [
      ...data.allPages
        .map((page: { slug: string }) => `/${page.slug}`)
        .filter((path: string) => !LEFT_OUT.test(path) && !FIXED.includes(path)),
      ...data.allPosts.map((post: { slug: string }) => `/posts/${post.slug}`),
    ];
  } catch (error) {
    // DatoCMS did not answer: the fixed pages are still listed.
    console.error("sitemap: DatoCMS request failed", error);
  }
  return [...FIXED, ...cms].map((path) => ({ url: `${SITE}${path === "/" ? "" : path}` }));
}
