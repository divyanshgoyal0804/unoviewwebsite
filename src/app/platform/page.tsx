import type { Metadata } from "next";
import { platform } from "@/content/platform";
import { ContentPageView } from "@/components/pages/ContentPageView";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...platform.meta, path: platform.path });

export default function Page() {
  return <ContentPageView page={platform} />;
}
