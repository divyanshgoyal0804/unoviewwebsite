// Run against a production build. Read-only, no form submissions or external link visits.
import assert from "node:assert/strict";
import { chromium } from "@playwright/test";

const base = new URL(process.argv[2] || "http://localhost:3000").origin;
const origin = "https://unoview.in";
const read = async (path, contentType) => {
  const response = await fetch(base + path, { redirect: "error" });
  assert.equal(response.status, 200, path);
  assert.match(response.headers.get("content-type") || "", contentType, path);
  return response.text();
};
const robots = await read("/robots.txt", /^text\/plain\b/i);
assert.match(robots, /^Allow: \/$/m);
assert.doesNotMatch(robots, /^Disallow: \/$/m);
assert(robots.includes("Sitemap: " + origin + "/sitemap.xml"),
  `${base}/robots.txt must advertise ${origin}/sitemap.xml. Check the deployment and DNS.`);
const xml = await read("/sitemap.xml", /^(application|text)\/xml\b/i);
assert.match(xml, /<urlset\s+xmlns="http:\/\/www.sitemaps.org\/schemas\/sitemap\/0.9"/);
const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => {
  const { pathname } = new URL(url);
  assert.equal(url, origin + pathname);
  assert(!pathname.startsWith("/api/"));
  return pathname;
});
assert(paths.includes("/") && paths.includes("/what-is-a-vms"));
assert.equal(new Set(paths).size, paths.length);

const titles = new Set();
const descriptions = new Set();
const ids = new Map();
const links = new Set();
const outgoing = new Map();
const browser = await chromium.launch();
try {
  // Verify that a crawler can read copy and follow links before hydration.
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.route("**/*", (route) => route.request().resourceType() === "document"
    ? route.continue() : route.abort());
  for (const path of paths) {
    const res = await page.goto(base + path);
    assert.equal(res.status(), 200, path);
    assert.equal(page.url(), base + path);
    assert.match(res.headers()["content-type"] || "", /^text\/html\b/i, path);
    assert.doesNotMatch(res.headers()["x-robots-tag"] || "", /\b(noindex|none|nofollow)\b/i, path);
    const info = await page.evaluate(() => {
      const all = (selector) => [...document.querySelectorAll(selector)];
      const meta = (key) => document.querySelector(`meta[name="${key}"], meta[property="${key}"]`)?.content;
      return {
        title: document.title,
        verification: all('head meta[name="google-site-verification"]').map((m) => m.content),
        description: meta("description"),
        robots: all('meta[name="robots"],meta[name="googlebot"]').map((m) => m.content).join(", "),
        h1: all("h1").map((h) => h.textContent.trim()),
        canonical: all('link[rel="canonical"]').map((a) => a.href),
        og: meta("og:url"),
        images: [meta("og:image"), meta("twitter:image")],
        schema: all('script[type="application/ld+json"]').flatMap((s) => JSON.parse(s.textContent)),
        links: all("a[href]").map((a) => a.href),
        ids: all("[id]").map((el) => el.id),
      };
    });
    assert(info.title && !titles.has(info.title), path + " title");
    assert(info.description && !descriptions.has(info.description), path + " description");
    titles.add(info.title);
    descriptions.add(info.description);
    assert.equal(info.h1.length, 1, path);
    assert(info.h1[0]);
    assert.match(info.robots, /\bindex\b/i);
    assert.doesNotMatch(info.robots, /\b(noindex|none|nofollow)\b/i);
    assert.deepEqual(info.canonical, [origin + path]);
    assert.equal(new URL(info.og).href, origin + path);
    for (const image of info.images) assert.equal(image, origin + "/opengraph-image.png");
    if (path === "/") {
      const expected = process.env.GOOGLE_SITE_VERIFICATION?.trim();
      if (expected) assert.deepEqual(info.verification, [expected], "Homepage Search Console verification tag");
      for (const type of ["Organization", "WebSite", "SoftwareApplication"]) {
        assert(info.schema.some((item) => item["@type"] === type), type);
      }
    } else {
      const crumbs = info.schema.find((item) => item["@type"] === "BreadcrumbList");
      assert.equal(crumbs?.itemListElement.at(-1).item, origin + path, path);
    }
    ids.set(path, new Set(info.ids));
    outgoing.set(path, new Set());
    for (const href of info.links) {
      const url = new URL(href);
      if ([origin, base].includes(url.origin)) {
        links.add(url.pathname + url.hash);
        outgoing.get(path).add(url.pathname);
      }
    }
  }
  for (const target of links) {
    const [path, anchor] = target.split("#");
    assert(ids.has(path), "Link missing from sitemap " + target);
    if (anchor) assert(ids.get(path).has(decodeURIComponent(anchor)), "Broken anchor " + target);
  }
  // Self-links or a cycle between orphan pages do not make a page discoverable.
  const reachable = new Set(["/"]);
  for (const path of reachable) {
    for (const next of outgoing.get(path)) reachable.add(next);
  }
  for (const path of paths) assert(reachable.has(path), "No link path from homepage to " + path);
  const image = await fetch(base + "/opengraph-image.png");
  assert.equal(image.status, 200);
  assert.match(image.headers.get("content-type"), /^image\/png/);
  const missing = await page.goto(base + "/features/no-such-feature");
  assert.equal(missing.status(), 404);
  assert(await page.locator('meta[name="robots"][content*="noindex"]').count());
  console.log(`Passed on ${paths.length} pages and ${links.size} distinct internal link targets.`);
} finally {
  await browser.close();
}
