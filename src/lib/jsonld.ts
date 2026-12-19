import { trail } from "@/content/routes";
import { site } from "@/content/site";
import type { FaqGroup } from "@/content/types";
import { absoluteUrl } from "./seo";

type Json = Record<string, unknown>;

/** Safe to place inside a script element: escapes `<` and line separators. */
export function serializeJsonLd(data: Json | Json[]): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

const CONTEXT = "https://schema.org";

export function organizationJsonLd(): Json {
  return {
    "@context": CONTEXT,
    "@type": "Organization",
    "@id": absoluteUrl("/#organization"),
    name: site.name,
    logo: absoluteUrl("/apple-icon.png"),
    sameAs: [site.contact.linkedInUrl],
    email: site.contact.email,
    telephone: `+91${site.contact.phone}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "1st floor A-83, A block, Sector 63",
      addressLocality: "Noida",
      postalCode: "201301",
      addressCountry: "IN",
    },
    url: absoluteUrl("/"),
  };
}

export function websiteJsonLd(): Json {
  return {
    "@context": CONTEXT,
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    name: site.name,
    url: absoluteUrl("/"),
    inLanguage: "en-IN",
    publisher: { "@id": absoluteUrl("/#organization") },
    about: { "@id": absoluteUrl("/#software") },
  };
}

/** No offers, ratings or other unverified fields. */
export function softwareApplicationJsonLd(description: string): Json {
  return {
    "@context": CONTEXT,
    "@type": "SoftwareApplication",
    "@id": absoluteUrl("/#software"),
    name: site.name,
    publisher: { "@id": absoluteUrl("/#organization") },
    applicationSubCategory: "Video management software",
    applicationCategory: "BusinessApplication",
    featureList: ["Multi-site monitoring", "Live video", "Video analytics", "Alerts", "Recorder playback", "Camera health monitoring"],
    description,
    url: absoluteUrl("/"),
  };
}

export function breadcrumbJsonLd(path: string): Json | null {
  if (path === "/") return null;
  return {
    "@context": CONTEXT,
    "@type": "BreadcrumbList",
    itemListElement: trail(path).map((r, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: r.label,
      item: absoluteUrl(r.path),
    })),
  };
}

/** Mirrors the visible answers exactly: paragraphs joined by a blank line. */
export function faqJsonLd(groups: FaqGroup[]): Json {
  return {
    "@context": CONTEXT,
    "@type": "FAQPage",
    mainEntity: groups.flatMap((g) =>
      g.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a.join("\n\n") },
      })),
    ),
  };
}
