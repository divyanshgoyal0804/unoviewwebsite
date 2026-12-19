import { breadcrumbJsonLd, faqJsonLd, organizationJsonLd, serializeJsonLd, softwareApplicationJsonLd, websiteJsonLd } from "@/lib/jsonld";
import type { FaqGroup } from "@/content/types";

/** The only inline script on the site: structured data, not executed. */
function Script({ data }: { data: Parameters<typeof serializeJsonLd>[0] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}

/** Place on the homepage: Organization, WebSite and SoftwareApplication. */
export function SiteJsonLd({ description }: { description: string }) {
  return <Script data={[organizationJsonLd(), websiteJsonLd(), softwareApplicationJsonLd(description)]} />;
}

export function BreadcrumbJsonLd({ path }: { path: string }) {
  const data = breadcrumbJsonLd(path);
  return data ? <Script data={data} /> : null;
}

export function FaqJsonLd({ groups }: { groups: FaqGroup[] }) {
  return <Script data={faqJsonLd(groups)} />;
}
