import type { Metadata } from "next";
import { featureGroups } from "@/content/capabilities";
import { featuresIndex } from "@/content/features";
import { FeaturesView } from "@/components/pages/FeaturesView";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...featuresIndex.meta, path: "/features" });

export default function Page() {
  return (
    <FeaturesView
      path="/features"
      h1={featuresIndex.h1}
      lede={featuresIndex.lede}
      groups={featureGroups}
      next={featuresIndex.next}
    />
  );
}
