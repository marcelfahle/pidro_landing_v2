import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { SiteHead } from "@/components/SiteHead";
import { bree, nunito } from "@/components/home/fonts";
import { BASE } from "@/lib/meta";
import "@/styles/globals.css";

// /new and /beta keep their own frame: the dark felt, Inter, no header or footer.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = { metadataBase: BASE };

// Tints the mobile browser chrome (status bar / toolbar) to the page's felt.
export const viewport: Viewport = {
  themeColor: "#0d304b",
};

export default function LaunchLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${bree.variable} ${nunito.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <SiteHead />
      </head>
      <body className="min-h-screen flex flex-col text-gray-200 font-sans leading-[1.5] bg-[radial-gradient(circle,rgba(28,103,160,1)_0%,rgba(13,48,75,1)_100%)]">
        <main className="flex-grow px-4 pb-10 max-w-6xl mx-auto w-full">{children}</main>
      </body>
    </html>
  );
}
