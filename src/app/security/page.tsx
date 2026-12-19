import type { Metadata } from "next";
import { security } from "@/content/platform";
import { ContentPageView } from "@/components/pages/ContentPageView";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...security.meta, path: security.path });

export default function Page() {
  return <ContentPageView page={security} />;
}
