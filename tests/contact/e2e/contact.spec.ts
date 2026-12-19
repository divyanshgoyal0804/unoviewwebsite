import { expect, test, type Browser, type Page } from "@playwright/test";
import net from "node:net";

const PATHNAME = process.env.E2E_PATH ?? "/contact";
const MAILPIT = "http://127.0.0.1:8125";

let ipCounter = 10;
const nextIp = () => `198.51.100.${++ipCounter}`;

async function mp<T>(path: string, init?: RequestInit): Promise<T> {
  const r = await fetch(MAILPIT + path, init);
  return (await r.json()) as T;
}
interface Summary { ID: string }
interface Detail {
  From: { Address: string; Name: string };
  To: { Address: string }[];
  ReplyTo: { Address: string; Name: string }[];
  Cc: unknown[];
  Bcc: unknown[];
  Subject: string;
  Text: string;
}
async function messages(): Promise<Summary[]> {
  return (await mp<{ messages: Summary[] }>("/api/v1/messages")).messages ?? [];
}
async function detail(id: string): Promise<Detail> {
  return mp<Detail>(`/api/v1/message/${id}`);
}
async function waitForCount(n: number) {
  await expect.poll(async () => (await messages()).length, { timeout: 8000 }).toBe(n);
}

/** TCP proxy in front of Mailpit so the test can take SMTP "down" and bring it back. */
class SmtpProxy {
  private server: net.Server | null = null;
  private sockets = new Set<net.Socket>();
  start() {
    return new Promise<void>((resolve) => {
      this.server = net.createServer((c) => {
        const up = net.connect(1125, "127.0.0.1");
        this.sockets.add(c).add(up);
        c.pipe(up).pipe(c);
        for (const s of [c, up]) {
          s.on("close", () => this.sockets.delete(s));
          s.on("error", () => s.destroy());
        }
      });
      this.server.listen(1126, "127.0.0.1", resolve);
    });
  }
  stop() {
    return new Promise<void>((resolve) => {
      this.sockets.forEach((s) => s.destroy());
      if (!this.server) return resolve();
      this.server.close(() => resolve());
      this.server = null;
    });
  }
}

async function open(browser: Browser, ip = nextIp()) {
  const context = await browser.newContext({ extraHTTPHeaders: { "x-forwarded-for": ip } });
  const page = await context.newPage();
  await page.goto(PATHNAME);
  await expect(page.getByRole("button", { name: /^Send enquiry/ })).toBeEnabled();
  return { page, context, ip };
}

async function fill(page: Page, data: Record<string, string>) {
  for (const [label, value] of Object.entries(data)) await page.getByLabel(label, { exact: false }).first().fill(value);
}
const valid = (tag: string) => ({
  Name: "Asha Rao",
  Company: "Example Motors",
  Email: `asha.${tag}@example.com`,
  "Phone with country code": "+91 98765 43210",
  "Number of locations": "12",
  "Approximate number of cameras": "340",
  "What would you like to improve?": `Synthetic enquiry ${tag}. Line two.`,
});
const apiPost = (page: Page, data: unknown, headers: Record<string, string> = {}) =>
  page.request.post("/api/contact", { data: data as object, headers: { origin: new URL(page.url()).origin, ...headers } });

const body = (tag: string, extra: Record<string, unknown> = {}) => ({
  name: "Asha Rao",
  company: "Example Motors",
  email: `api.${tag}@example.com`,
  message: `API ${tag}`,
  submissionId: `sub-${tag}-0000000000000000`,
  elapsedMs: 5000,
  trap: "",
  ...extra,
});

test.describe("configured server", () => {
  const proxy = new SmtpProxy();
  test.beforeAll(async () => {
    await proxy.start();
  });
  test.afterAll(async () => {
    await proxy.stop();
  });
  test.beforeEach(async () => {
    await fetch(MAILPIT + "/api/v1/messages", { method: "DELETE" });
  });

  test("@configured valid send reaches the capture server with the right envelope", async ({ browser }) => {
    const { page } = await open(browser);
    await fill(page, valid("one"));
    await page.getByRole("button", { name: "Send enquiry" }).click();
    const success = page.getByTestId("contact-success");
    await expect(success).toBeVisible();
    await expect(success).toBeFocused();
    await expect(success).toContainText("sent to our team");
    await expect(success).not.toContainText(/delivered|inbox|read/i);
    await waitForCount(1);
    const m = await detail((await messages())[0].ID);
    expect(m.To.map((t) => t.Address)).toEqual(["team@example.com"]);
    expect(m.From.Address).toBe("enquiries@example.net");
    expect(m.From.Name).toBe("UNOview Website");
    expect(m.ReplyTo.map((r) => r.Address)).toEqual(["asha.one@example.com"]);
    expect(m.Cc ?? []).toHaveLength(0);
    expect(m.Bcc ?? []).toHaveLength(0);
    expect(m.Subject).toBe("New UNOview enquiry from Example Motors");
    expect(m.Text).toContain("Name:       Asha Rao");
    expect(m.Text).toContain("Phone:      +919876543210");
    expect(m.Text).toContain("Locations:  12");
    expect(m.Text).toContain("Cameras:    340");
    expect(m.Text).toContain("Synthetic enquiry one. Line two.");
    expect(m.Text).toMatch(/Reference UV-[0-9A-F]{10}/);
  });

  test("@configured invalid input shows field errors, focuses the summary, sends nothing", async ({ browser }) => {
    const { page } = await open(browser);
    await fill(page, { Email: "not-an-email", "Phone with country code": "12345", "Number of locations": "0" });
    await page.getByRole("button", { name: "Send enquiry" }).click();
    const summary = page.getByTestId("contact-error-summary");
    await expect(summary).toBeFocused();
    await expect(summary).toContainText("5 problems");
    const email = page.getByLabel("Email", { exact: false }).first();
    await expect(email).toHaveAttribute("aria-invalid", "true");
    const describedBy = await email.getAttribute("aria-describedby");
    expect(describedBy).toBeTruthy();
    await expect(page.locator(`#${describedBy!.split(" ").pop()!.replace(/:/g, "\\:")}`)).toContainText("name@example.com");
    // typed values are preserved
    await expect(email).toHaveValue("not-an-email");
    // summary links move focus to the field
    await summary.getByRole("link", { name: /^Name/ }).click();
    await expect(page.getByLabel("Name", { exact: false }).first()).toBeFocused();
    expect(await messages()).toHaveLength(0);
  });

  test("@configured double click sends exactly one message", async ({ browser }) => {
    const { page } = await open(browser);
    await fill(page, valid("double"));
    await page.getByRole("button", { name: "Send enquiry" }).dblclick();
    await expect(page.getByTestId("contact-success")).toBeVisible();
    await page.waitForTimeout(800);
    expect(await messages()).toHaveLength(1);
  });

  test("@configured server-side duplicate (same id, then same content) is not sent twice", async ({ browser }) => {
    const { page } = await open(browser);
    const b = body("dup");
    const first = await apiPost(page, b);
    expect(first.status()).toBe(200);
    const again = await apiPost(page, b);
    expect((await again.json()).duplicate).toBe(true);
    const sameContent = await apiPost(page, { ...b, submissionId: "sub-dup-other-0000000000" });
    expect((await sameContent.json()).duplicate).toBe(true);
    await waitForCount(1);
  });

  test("@configured honeypot and too-fast submissions are refused, never shown as success", async ({ browser }) => {
    const { page } = await open(browser);
    await fill(page, valid("trap"));
    await page.evaluate(() => {
      const el = document.querySelector<HTMLInputElement>('input[name="contact_hp_x7"]')!;
      const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
      set.call(el, "http://spam.example");
    });
    await page.getByRole("button", { name: "Send enquiry" }).click();
    await expect(page.getByTestId("contact-status")).toContainText("could not send");
    await expect(page.getByTestId("contact-success")).toHaveCount(0);
    await expect(page.getByLabel("Name", { exact: false }).first()).toHaveValue("Asha Rao");
    // direct API: trap and fast fill
    expect((await apiPost(page, body("t1", { trap: "x" }))).status()).toBe(422);
    expect((await apiPost(page, body("t2", { elapsedMs: 100 }))).status()).toBe(422);
    expect((await apiPost(page, { ...body("t3"), extra: 1 })).status()).toBe(400);
    expect(await messages()).toHaveLength(0);
  });

  test("@configured a fast human is made to wait, not rejected", async ({ browser }) => {
    const { page } = await open(browser);
    await fill(page, valid("fast"));
    await page.getByRole("button", { name: "Send enquiry" }).click();
    await expect(page.getByTestId("contact-success")).toBeVisible();
    await waitForCount(1);
  });

  test("@configured rate limit answers 429 with Retry-After for one client only", async ({ browser }) => {
    const { page, ip } = await open(browser);
    let last = 0;
    let retryAfter: string | undefined;
    for (let i = 0; i < 11; i++) {
      const r = await apiPost(page, body("rl" + i, { email: "bad" }));
      last = r.status();
      retryAfter = r.headers()["retry-after"];
    }
    expect(last).toBe(429);
    expect(Number(retryAfter)).toBeGreaterThan(0);
    const other = await open(browser);
    expect(other.ip).not.toBe(ip);
    const ok = await apiPost(other.page, body("rl-other"));
    expect(ok.status()).toBe(200);
  });

  test("@configured SMTP down shows a retryable error with input kept, then recovers", async ({ browser }) => {
    const { page } = await open(browser);
    await fill(page, valid("outage"));
    await proxy.stop();
    await page.getByRole("button", { name: "Send enquiry" }).click();
    const status = page.getByTestId("contact-status");
    await expect(status).toContainText("could not send your enquiry", { timeout: 30_000 });
    await expect(page.getByTestId("contact-success")).toHaveCount(0);
    await expect(page.getByLabel("Name", { exact: false }).first()).toHaveValue("Asha Rao");
    await expect(page.getByLabel("What would you like", { exact: false })).toHaveValue(/Synthetic enquiry outage/);
    expect(await messages()).toHaveLength(0);
    await proxy.start();
    await page.getByRole("button", { name: "Send enquiry again" }).click();
    await expect(page.getByTestId("contact-success")).toBeVisible({ timeout: 30_000 });
    await waitForCount(1);
  });

  test("@configured header injection cannot add recipients or headers", async ({ browser }) => {
    const { page } = await open(browser);
    const evil = await apiPost(page, body("inj1", { email: "a@example.com\r\nBcc: victim@example.com" }));
    expect(evil.status()).toBe(422);
    const evil2 = await apiPost(page, body("inj2", { email: "a@example.com,victim@example.com" }));
    expect(evil2.status()).toBe(422);
    const named = await apiPost(
      page,
      body("inj3", { name: "Eve\r\nBcc: victim@example.com", company: "Evil\nSubject: hijack", message: "x\r\nBcc: victim@example.com" }),
    );
    expect(named.status()).toBe(200);
    await waitForCount(1);
    const m = await detail((await messages())[0].ID);
    expect(m.Bcc ?? []).toHaveLength(0);
    expect(m.To.map((t) => t.Address)).toEqual(["team@example.com"]);
    expect(m.Subject).toBe("New UNOview enquiry from Evil Subject: hijack");
    expect(m.ReplyTo).toHaveLength(1);
    expect(JSON.stringify(m.To) + JSON.stringify(m.Cc)).not.toContain("victim");
  });

  test("@configured cross-origin, wrong content type and oversized bodies are refused", async ({ browser }) => {
    const { page } = await open(browser);
    expect((await apiPost(page, body("co1"), { origin: "https://evil.example" })).status()).toBe(403);
    expect((await apiPost(page, body("co2"), { origin: "", "sec-fetch-site": "cross-site" })).status()).toBe(403);
    const noOrigin = await page.request.post("/api/contact", { data: body("co3") as object });
    expect(noOrigin.status()).toBe(403);
    const wrongType = await page.request.post("/api/contact", {
      data: "name=x",
      headers: { origin: new URL(page.url()).origin, "content-type": "application/x-www-form-urlencoded" },
    });
    expect(wrongType.status()).toBe(415);
    const big = await apiPost(page, body("big", { message: "x".repeat(60_000) }));
    expect(big.status()).toBe(413);
    expect(await messages()).toHaveLength(0);
  });

  test("@configured works at 360px without horizontal scroll and with 44px targets", async ({ browser }) => {
    const { page } = await open(browser);
    await page.setViewportSize({ width: 360, height: 800 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
    for (const el of await page.locator("form input:not([tabindex='-1']), form textarea, form button").all()) {
      const box = await el.boundingBox();
      expect(box!.height).toBeGreaterThanOrEqual(44);
    }
  });
});

test.describe("missing configuration", () => {
  test("@unconfigured the form fails visibly and keeps the input; the API answers 503", async ({ browser }) => {
    const { page } = await open(browser);
    await fill(page, valid("noconf"));
    await page.getByRole("button", { name: "Send enquiry" }).click();
    await expect(page.getByTestId("contact-status")).toContainText("not available right now");
    await expect(page.getByTestId("contact-success")).toHaveCount(0);
    await expect(page.getByLabel("Name", { exact: false }).first()).toHaveValue("Asha Rao");
    const r = await apiPost(page, body("noconf"));
    expect(r.status()).toBe(503);
    expect(JSON.stringify(await r.json())).not.toMatch(/SMTP|CONTACT_/);
  });
});
