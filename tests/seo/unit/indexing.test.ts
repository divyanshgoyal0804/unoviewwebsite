import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { routes } from "@/content/routes";
import { googleVerification, pageMetadata } from "@/lib/seo";
import { vmsGuide } from "@/content/vmsGuide";

const canonical = "https://unoview.in";
const guide = () => pageMetadata({ ...vmsGuide.meta, path: vmsGuide.path });

describe("public search visibility", () => {
  beforeEach(() => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("SITE_URL", canonical);
    vi.stubEnv("ALLOW_INDEXING", "true");
    for (const key of ["VERCEL_ENV", "DEPLOY_ENV", "CONTEXT"]) vi.stubEnv(key, undefined);
  });

  afterEach(() => vi.unstubAllEnvs());

  it("supports DNS verification or an optional HTML verification token", () => {
    vi.stubEnv("GOOGLE_SITE_VERIFICATION", undefined);
    expect(googleVerification()).toBeUndefined();
    vi.stubEnv("GOOGLE_SITE_VERIFICATION", "  test-1_ABC  ");
    expect(googleVerification()).toEqual({ google: "test-1_ABC" });
  });

  it.each(['<meta name="google-site-verification" content="test">', "google-site-verification=test"])(
    "rejects a pasted tag or DNS record (%s) in place of a token",
    (value) => {
      vi.stubEnv("GOOGLE_SITE_VERIFICATION", value);
      expect(googleVerification).toThrow("content value only");
    },
  );

  it("publishes exactly the canonical routes and links the sitemap", () => {
    vi.stubEnv("VERCEL_ENV", "production");
    expect(robots().sitemap).toBe(canonical + "/sitemap.xml");
    const paths = routes.map(({ path }) => path);
    expect(new Set(paths).size).toBe(paths.length);
    expect(paths).toContain(vmsGuide.path);
    expect(sitemap().map((r) => r.url)).toEqual(paths.map((p) => canonical + p));
    expect(guide().robots).toMatchObject({ index: true, follow: true });
    expect(guide().alternates?.canonical).toBe(canonical + vmsGuide.path);
  });

  it.each([
    ["VERCEL_ENV", "preview"], ["DEPLOY_ENV", "staging"], ["CONTEXT", "deploy-preview"],
    ["NODE_ENV", "development"], ["SITE_URL", "http://localhost:3000"],
    ["SITE_URL", "https://unoview.in.example.org"], ["SITE_URL", ""],
    ["ALLOW_INDEXING", "false"], ["ALLOW_INDEXING", undefined],
  ])("blocks indexing for %s=%s", (key, value) => {
    vi.stubEnv(key, value);
    vi.stubEnv("GOOGLE_SITE_VERIFICATION", "test-token");
    expect(googleVerification()).toBeUndefined();
    expect(robots().rules).toEqual({ userAgent: "*", disallow: "/" });
    expect(sitemap()).toEqual([]);
    expect(guide().robots).toMatchObject({ index: false, follow: false });
    expect(guide().alternates?.canonical).toBe(canonical + vmsGuide.path);
  });
});
