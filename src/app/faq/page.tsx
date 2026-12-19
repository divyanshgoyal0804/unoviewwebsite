import type { Metadata } from "next";
import { faq } from "@/content/faq";
import { FaqView } from "@/components/pages/FaqView";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...faq.meta, path: "/faq" });

export default function Page() {
  return <FaqView path="/faq" h1={faq.h1} lede={faq.lede} groups={faq.groups} next={faq.next} />;
}
