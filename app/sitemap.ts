import type { MetadataRoute } from "next";

const SITE = "https://www.pidro.online";

const FIXED = [
  "/",
  "/sv",
  "/how-to-play-pidro",
  "/regler",
  "/contact",
  "/kontakt",
  "/privacy-policy",
  "/terms-of-use",
  "/delete-account",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return FIXED.map((path) => ({ url: `${SITE}${path === "/" ? "" : path}` }));
}
