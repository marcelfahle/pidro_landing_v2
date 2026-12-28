/** @type {import('next').NextConfig} */
const backendOrigin = (
  process.env.PIDRO_BACKEND_ORIGIN || "https://app.pidro.online"
).replace(/\/$/, "");

// The switch for News (/news, /nyheter). Off, the site does not link or list it, and
// its addresses lead home for now. The code stays: set it to true to bring News back.
const newsOn = false;

const nextConfig = {
  reactStrictMode: true,
  env: {
    PIDRO_NEWS: newsOn ? "on" : "off",
  },
  compiler: {
    styledComponents: true,
  },
  // Every language has its own root layout, so an address that matches no page
  // needs a 404 page of its own (app/global-not-found.tsx).
  experimental: {
    globalNotFound: true,
  },
  // A new post's share picture is drawn on its first request (app/og/[page]).
  outputFileTracingIncludes: {
    "/og/[page]": ["./app/og/*"],
  },
  async redirects() {
    // Old copies of the policies. The current ones are code pages
    // (app/(en)/privacy-policy, terms-of-use).
    return [
      { source: "/privacy", destination: "/privacy-policy", permanent: true },
      { source: "/terms", destination: "/terms-of-use", permanent: true },
      // The old site's pages and posts (DatoCMS) and the old game's account pages.
      // /reset-password is a route of its own, because a redirect here would keep the query.
      { source: "/login", destination: "/", permanent: true },
      { source: "/profile", destination: "/", permanent: true },
      { source: "/support", destination: "/contact", permanent: true },
      { source: "/data-deletion", destination: "/delete-account", permanent: true },
      { source: "/sa-har-aterstaller-du-ditt-losenord-och-loggar-in-i-pidro", destination: "/kontakt", permanent: true },
      { source: "/posts/sa-har-aterstaller-du-ditt-losenord-och-loggar-in-i-pidro", destination: "/kontakt", permanent: true },
      { source: "/posts/how-to-reset-your-password-and-log-in-to-pidro", destination: "/contact", permanent: true },
      // The old blog, the old app's changelog and its posts about the old app.
      { source: "/blog", destination: "/", permanent: true },
      { source: "/changelog", destination: "/", permanent: true },
      {
        source:
          "/posts/:slug(leaving-a-game-counts-as-a-loss-from-now-on|facebook-login-is-back|player-blacklist|pidro-game-updates-for-september-october|how-to-enjoy-a-game-of-pidro)",
        destination: "/",
        permanent: true,
      },
      {
        source:
          "/posts/:slug(pidro-insights-elevate-your-pidro-skills-with-our-advanced-strategy-guide|the-queen-s-secret-power-in-pidro-unveiled|pidro-strategy-navigating-the-consequences-of-a-bad-call|are-you-counting-your-cards-right-in-pidro|pidro-insights-why-having-a-long-hand-beats-high-cards|pidro-101-common-beginner-mistakes-to-avoid|master-the-exciting-world-of-pidro-a-guide-to-the-classic-card-game)",
        destination: "/how-to-play-pidro",
        permanent: true,
      },
      { source: "/pidro-a-fantastic-alternative-to-pedro", destination: "/louisiana-pedro-rules", permanent: true },
      // The in-app purchase pages showed Pidro Classic's prices.
      { source: "/in-app-purchases-:store", destination: "/terms-of-use", permanent: true },
      { source: "/subscription-cancellation", destination: "/terms-of-use", permanent: true },
      { source: "/cancellation-survey", destination: "/terms-of-use", permanent: true },
      // Switch day: beta links (mails, shares) reach the store apps through /get.
      // Temporary, so a rollback of the server switch can drop it without stale caches.
      { source: "/beta", destination: "/get", permanent: false },
      { source: "/beta/:path*", destination: "/get", permanent: false },
      // News is parked: its pages and feeds lead home. Temporary, so it can come back.
      ...(newsOn
        ? []
        : [
            { source: "/news/:path*", destination: "/", permanent: false },
            { source: "/nyheter/:path*", destination: "/sv", permanent: false },
          ]),
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/j/:path*",
          destination: `${backendOrigin}/j/:path*`,
        },
        {
          source: "/play/:path*",
          destination: `${backendOrigin}/play/:path*`,
        },
        {
          source: "/app/:path*",
          destination: `${backendOrigin}/app/:path*`,
        },
        {
          source: "/get",
          destination: `${backendOrigin}/get`,
        },
        {
          source: "/.well-known/:path*",
          destination: `${backendOrigin}/.well-known/:path*`,
        },
        {
          source: "/apple-app-site-association",
          destination: `${backendOrigin}/apple-app-site-association`,
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

module.exports = nextConfig;
