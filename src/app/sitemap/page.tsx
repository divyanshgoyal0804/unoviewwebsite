import { sitemapPage } from "@/content/sitemapPage";
import { SitemapView } from "@/components/pages/SitemapView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...sitemapPage.meta, path: "/sitemap" });

export default function Page() {
  return <SitemapView path="/sitemap" h1={sitemapPage.h1} lede={sitemapPage.lede} />;
}
