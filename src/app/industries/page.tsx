import type { Metadata } from "next";
import { industriesIndex, industryPages } from "@/content/industries";
import { IndustriesIndexView } from "@/components/pages/IndustriesIndexView";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...industriesIndex.meta, path: "/industries" });

export default function Page() {
  return (
    <IndustriesIndexView
      path="/industries"
      h1={industriesIndex.h1}
      lede={industriesIndex.lede}
      howToChoose={industriesIndex.howToChoose}
      pages={industryPages}
      next={industriesIndex.next}
    />
  );
}
