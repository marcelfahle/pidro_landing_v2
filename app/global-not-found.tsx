import type { Metadata } from "next";
import { NOT_FOUND_TITLE, NotFound } from "@/components/NotFound";
import { SiteDocument } from "@/components/SiteDocument";

// An address that matches no page. Its language is not known, so it is in English.
export const metadata: Metadata = { title: NOT_FOUND_TITLE.en };

export default function GlobalNotFound() {
  return (
    <SiteDocument lang="en">
      <NotFound lang="en" />
    </SiteDocument>
  );
}
