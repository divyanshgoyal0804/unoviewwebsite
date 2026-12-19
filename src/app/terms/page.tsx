import type { Metadata } from "next";
import { terms } from "@/content/legal";
import { LegalView } from "@/components/pages/LegalView";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...terms.meta, path: terms.path });

export default function Page() {
  return <LegalView page={terms} />;
}
