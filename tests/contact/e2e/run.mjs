// Runs the contact e2e in two phases, each with its own dev server:
//   configured   SMTP -> TCP proxy (1126) -> Mailpit SMTP (1125, loopback only)
//   unconfigured no CONTACT_*/SMTP_* variables at all
// Requires Mailpit on 127.0.0.1:1125 (SMTP) and :8125 (HTTP). Never touches a real host.
import { spawn, spawnSync } from "node:child_process";
import { rmSync } from "node:fs";

const PORT = process.env.E2E_PORT ?? "4320";
const DIST = process.env.NEXT_DIST_DIR ?? ".next-contact";
const PATHNAME = process.env.E2E_PATH ?? "/contact";
const base = `http://localhost:${PORT}`;

async function up(url) {
  try {
    const r = await fetch(url);
    return r.status < 500 || r.status === 503;
  } catch {
    return false;
  }
}

async function phase(name, env) {
  const server = spawn("npx", ["next", "dev", "-p", PORT], {
    detached: true,
    stdio: ["ignore", "pipe", "pipe"],
    env: { ...process.env, NEXT_DIST_DIR: DIST, NEXT_TELEMETRY_DISABLED: "1", ...env },
  });
  server.stdout.on("data", () => {});
  server.stderr.on("data", () => {});
  let code = 1;
  try {
    for (let i = 0; i < 120 && !(await up(base + "/api/contact")); i++) await new Promise((r) => setTimeout(r, 500));
    // Warm the page so compile time does not count against test timeouts.
    await fetch(base + PATHNAME).catch(() => {});
    await fetch(base + PATHNAME).catch(() => {});
    const res = spawnSync("npx", ["playwright", "test", "--config", "tests/contact/e2e/playwright.config.ts", "--grep", `@${name}`], {
      stdio: "inherit",
      env: { ...process.env, E2E_PHASE: name, E2E_BASE_URL: base, E2E_PATH: PATHNAME },
    });
    code = res.status ?? 1;
  } finally {
    try { process.kill(-server.pid, "SIGTERM"); } catch {}
    await new Promise((r) => setTimeout(r, 1500));
    try { process.kill(-server.pid, "SIGKILL"); } catch {}
  }
  return code;
}

if (!(await up("http://127.0.0.1:8125/api/v1/info"))) {
  console.error("Mailpit is not running on 127.0.0.1:8125. Start it with: mailpit --listen 127.0.0.1:8125 --smtp 127.0.0.1:1125");
  process.exit(2);
}

const blank = { CONTACT_TO: "", CONTACT_FROM: "", SMTP_HOST: "", SMTP_PORT: "", SMTP_USER: "", SMTP_PASS: "", SMTP_SECURE: "", SITE_URL: "", TRUST_PROXY: "1" };
const a = await phase("configured", {
  CONTACT_TO: "team@example.com",
  CONTACT_FROM: "UNOview Website <enquiries@example.net>",
  SMTP_HOST: "127.0.0.1",
  SMTP_PORT: "1126",
  SMTP_SECURE: "false",
  SMTP_USER: "",
  SMTP_PASS: "",
  SITE_URL: "",
  TRUST_PROXY: "1",
});
const b = await phase("unconfigured", blank);
rmSync(DIST, { recursive: true, force: true });
process.exit(a || b ? 1 : 0);
