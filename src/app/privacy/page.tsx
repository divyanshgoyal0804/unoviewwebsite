import type { Metadata } from "next";
import { privacy } from "@/content/legal";
import { LegalView } from "@/components/pages/LegalView";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...privacy.meta, path: privacy.path });

export default function Page() {
  return <LegalView page={privacy} />;
}
