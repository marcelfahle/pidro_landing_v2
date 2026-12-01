import { Bree_Serif, Nunito } from "next/font/google";

export const bree = Bree_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bree",
  display: "swap",
});

export const nunito = Nunito({
  weight: ["500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});
