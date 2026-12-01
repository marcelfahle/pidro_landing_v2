export { auth as middleware } from "@/auth";

// Skip auth middleware on static public pages, public API routes, and backend rewrites
// so Vercel serves them straight from the edge with zero serverless cold starts.
export const config = {
  matcher: [
    "/((?!$|sv(?:/|$)|how-to-play-pidro(?:/|$)|regler(?:/|$)|contact(?:/|$)|kontakt(?:/|$)|new(?:/|$)|beta(?:/|$)|api/live-tables(?:/|$)|api/contact(?:/|$)|j(?:/|$)|play(?:/|$)|app(?:/|$)|get(?:/|$)|\\.well-known(?:/|$)|apple-app-site-association(?:/|$)|_next/static|_next/image|favicon\\.ico$).*)",
  ],
};
