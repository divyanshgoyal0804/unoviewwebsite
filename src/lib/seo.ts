import type { Metadata } from "next";
import { site } from "@/content/site";

/** Static HTML, robots.txt and the sitemap must all use the same build-time decision. */
export function indexingAllowed(): boolean {
  if (process.env.NODE_ENV !== "production" || process.env.ALLOW_INDEXING !== "true") return false;
  if ([process.env.VERCEL_ENV, process.env.DEPLOY_ENV, process.env.CONTEXT].some(
    (stage) => stage && stage !== "production",
  )) return false;
  return process.env.SITE_URL?.trim().replace(/\/$/, "") === site.origin;
}

export function absoluteUrl(path: string): string {
  return new URL(path, site.origin).href;
}

/** Search Console's HTML-tag method uses the public content value on the homepage. */
export function googleVerification(): Metadata["verification"] {
  if (!indexingAllowed()) return undefined;
  const token = process.env.GOOGLE_SITE_VERIFICATION?.trim();
  if (!token) return undefined; // Domain properties use DNS verification.
  if (/[\s<>"']/.test(token) || token.startsWith("google-site-verification=")) {
    throw new Error("Set GOOGLE_SITE_VERIFICATION to the HTML tag's content value only. For DNS verification leave it unset.");
  }
  return { google: token };
}

function robotsFor(): Metadata["robots"] {
  return indexingAllowed()
    ? { index: true, follow: true, "max-image-preview": "large" }
    : { index: false, follow: false, nocache: true };
}

interface PageSeo {
  title: string;
  description: string;
  path: string;
}

export function pageMetadata({ title, description, path }: PageSeo): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = `${title} | ${site.name}`;
  const image = {
    url: absoluteUrl("/opengraph-image.png"),
    alt: "UNOview multi-site video management system showing a showroom, a loading dock and a store entrance.",
    width: 1200,
    height: 630,
  };
  return {
    title: { absolute: fullTitle },
    description,
    robots: robotsFor(),
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_IN",
      title: fullTitle,
      description,
      url,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
  };
}
