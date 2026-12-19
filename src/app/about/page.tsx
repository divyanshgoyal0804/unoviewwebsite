import type { Metadata } from "next";
import { about } from "@/content/about";
import { ContentPageView } from "@/components/pages/ContentPageView";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...about.meta, path: about.path });

export default function Page() {
  return <ContentPageView page={about} />;
}
