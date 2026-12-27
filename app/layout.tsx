import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import SessionProvider from "@/components/SessionProvider";
import { LayoutFooter, LayoutHeader } from "@/components/SiteChrome";
import { bree, nunito } from "@/components/home/fonts";
import "@/styles/globals.css";

// Only the older pages use Inter, so it is not preloaded on the others.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: false,
});

// Every page names itself as canonical ("./" is its own path), unless it sets its own.
export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_ENV === "production"
      ? "https://www.pidro.online"
      : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "http://localhost:3000",
  ),
  alternates: { canonical: "./" },
};

// Tints the mobile browser chrome (status bar / toolbar) to the page's felt.
export const viewport: Viewport = {
  themeColor: "#0d304b",
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${bree.variable} ${nunito.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Before the first paint, so the store badges never move: Google Play first on Android. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `if(/android/i.test(navigator.userAgent))document.documentElement.classList.add("android")`,
          }}
        />
        <Script
          defer
          src="https://plausible.io/js/pa-5EjBdQUI9pVbymcQPSSkB.js"
          strategy="afterInteractive"
        />
        <Script id="plausible-init" strategy="afterInteractive">
          {`window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};plausible.init({customProperties:function(){var f=new URLSearchParams(location.search).get("from");return f?{from:f.slice(0,40)}:{}}})`}
        </Script>
      </head>
      <body className="min-h-screen flex flex-col text-gray-200 font-sans leading-[1.5] bg-[radial-gradient(circle,rgba(28,103,160,1)_0%,rgba(13,48,75,1)_100%)]">
        <SessionProvider>
          <LayoutHeader />
          <main className="flex-grow px-4 pb-10 max-w-6xl mx-auto w-full">{children}</main>
          <LayoutFooter />
        </SessionProvider>
      </body>
    </html>
  );
}
