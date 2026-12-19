import type { Metadata } from "next";
import { compatibility } from "@/content/platform";
import { ContentPageView } from "@/components/pages/ContentPageView";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...compatibility.meta, path: compatibility.path });

export default function Page() {
  return <ContentPageView page={compatibility} />;
}
