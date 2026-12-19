import type { Metadata } from "next";
import { howItWorks } from "@/content/platform";
import { ContentPageView } from "@/components/pages/ContentPageView";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...howItWorks.meta, path: howItWorks.path });

export default function Page() {
  return <ContentPageView page={howItWorks} />;
}
