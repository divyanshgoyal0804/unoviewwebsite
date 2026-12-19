/** Request-level checks for the contact endpoint. */

export const MAX_BODY_BYTES = 16 * 1024;

export function checkOrigin(headers: Headers, requestUrl: string, siteOrigin: string | null, trustProxy: boolean): boolean {
  const fetchSite = headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin") return false;
  const origin = headers.get("origin");
  if (!origin) return false;
  let originUrl: URL;
  try {
    originUrl = new URL(origin);
  } catch {
    return false;
  }
  if (siteOrigin && originUrl.origin === siteOrigin) return true;
  const hosts = [headers.get("host")];
  if (trustProxy) hosts.push(headers.get("x-forwarded-host"));
  hosts.push(new URL(requestUrl).host);
  return hosts.some((h) => h && h.split(",")[0].trim().toLowerCase() === originUrl.host.toLowerCase());
}

export class BodyTooLarge extends Error {}

/** Reads the body, aborting as soon as the cap is exceeded, whatever Content-Length claims. */
export async function readBodyCapped(request: Request, max = MAX_BODY_BYTES): Promise<string> {
  const declared = Number(request.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > max) throw new BodyTooLarge();
  if (!request.body) return "";
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > max) {
      await reader.cancel().catch(() => {});
      throw new BodyTooLarge();
    }
    chunks.push(value);
  }
  return new TextDecoder("utf-8", { fatal: true }).decode(Buffer.concat(chunks));
}
