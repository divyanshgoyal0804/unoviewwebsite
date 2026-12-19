import { ContentPageView } from "@/components/pages/ContentPageView";
import { vmsGuide } from "@/content/vmsGuide";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...vmsGuide.meta, path: vmsGuide.path });

export default function Page() {
  return <ContentPageView page={vmsGuide} />;
}
