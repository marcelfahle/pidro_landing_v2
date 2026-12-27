import type { Metadata } from "next";
import { NOT_FOUND_TITLE, NotFound } from "@/components/NotFound";

export const metadata: Metadata = { title: NOT_FOUND_TITLE.sv };

export default function NotFoundPage() {
  return <NotFound lang="sv" />;
}
