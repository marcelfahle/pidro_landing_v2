import type { StaticImageData } from "next/image";

import tableEn from "@/public/home/shots/table-en.png";
import tableSv from "@/public/home/shots/table-sv.png";
import tablePortraitEn from "@/public/home/shots/table-portrait-en.png";
import tablePortraitSv from "@/public/home/shots/table-portrait-sv.png";
import botSeatEn from "@/public/home/shots/bot-seat-en.png";
import botSeatSv from "@/public/home/shots/bot-seat-sv.png";
import botsEn from "@/public/home/shots/bots-en.png";
import botsSv from "@/public/home/shots/bots-sv.png";
import friendsEn from "@/public/home/shots/friends-table-en.png";
import friendsSv from "@/public/home/shots/friends-table-sv.png";
import lobbyEn from "@/public/home/shots/lobby-rules-en.png";
import lobbySv from "@/public/home/shots/lobby-rules-sv.png";
import leagueEn from "@/public/home/shots/league-en.png";
import leagueSv from "@/public/home/shots/league-sv.png";
import profileEn from "@/public/home/shots/profile-en.png";
import profileSv from "@/public/home/shots/profile-sv.png";

export const LANGS = ["en", "sv"] as const;
export type Lang = (typeof LANGS)[number];

export type Platform = "ios" | "android" | "computer";

export const STORE_LINKS = {
  ios: "https://apps.apple.com/app/pidro/id1137091987",
  android: "https://play.google.com/store/apps/details?id=com.oneapps.pidro",
} as const;

export type Store = keyof typeof STORE_LINKS;

export const STORE_NAMES: Record<Store, string> = {
  ios: "App Store",
  android: "Google Play",
};

export interface ShotSet {
  tableSide: StaticImageData;
  tableUpright: StaticImageData;
  botSeat: StaticImageData;
  bots: StaticImageData;
  friends: StaticImageData;
  lobby: StaticImageData;
  league: StaticImageData;
  profile: StaticImageData;
}

export const SHOTS: Record<Lang, ShotSet> = {
  en: {
    tableSide: tableEn,
    tableUpright: tablePortraitEn,
    botSeat: botSeatEn,
    bots: botsEn,
    friends: friendsEn,
    lobby: lobbyEn,
    league: leagueEn,
    profile: profileEn,
  },
  sv: {
    tableSide: tableSv,
    tableUpright: tablePortraitSv,
    botSeat: botSeatSv,
    bots: botsSv,
    friends: friendsSv,
    lobby: lobbySv,
    league: leagueSv,
    profile: profileSv,
  },
};

export interface PointCardMeta {
  id: string;
  src: string;
  rank: string;
  suit: "hearts" | "diamonds";
  points: number;
}

// The 6 scoring cards of a hearts trump hand in Pidro (14 points total).
export const POINT_CARDS: PointCardMeta[] = [
  { id: "hearts_14", src: "/home/cards/hearts_14.svg", rank: "A", suit: "hearts", points: 1 },
  { id: "hearts_11", src: "/home/cards/hearts_11.svg", rank: "J", suit: "hearts", points: 1 },
  { id: "hearts_10", src: "/home/cards/hearts_10.svg", rank: "10", suit: "hearts", points: 1 },
  { id: "hearts_5", src: "/home/cards/hearts_5.svg", rank: "5", suit: "hearts", points: 5 },
  { id: "diamonds_5", src: "/home/cards/diamonds_5.svg", rank: "5", suit: "diamonds", points: 5 },
  { id: "hearts_2", src: "/home/cards/hearts_2.svg", rank: "2", suit: "hearts", points: 1 },
];

export const HERO_PLAYERS = {
  north: { name: "-mirmeli-", avatar: "/home/faces/mirmeli.jpg", team: "us" as const },
  west: { name: "Tobbe78", avatar: "/home/faces/tobbe78.jpg", team: "them" as const },
  east: { name: "Nicas", avatar: "/home/faces/nicas.jpg", team: "them" as const },
};
