# Contact form setup

The form posts to `POST /api/contact` on the same origin. The server validates the enquiry and sends one plain-text email by SMTP to the address in `CONTACT_TO`. Nothing is read from the browser except the visitor's own details.

## What "success" means

The visitor sees "Your enquiry was sent to our team" only after the SMTP server accepted the message for every recipient. That is acceptance by your mail provider. It is not proof that the message reached or was read in an inbox. If the SMTP server refuses or is unreachable, the visitor sees an error, keeps what they typed and can retry.

## Variables (server only, none are exposed to the browser)

| Variable | Required | Meaning |
|---|---|---|
| `CONTACT_TO` | yes | Recipient. One address or up to five, comma separated. |
| `CONTACT_FROM` | yes | Sender, `Name <address>` or just the address. Must be an address your provider has verified. |
| `SMTP_HOST`, `SMTP_PORT` | yes | Your provider's SMTP endpoint. |
| `SMTP_SECURE` | no | `true` for implicit TLS (port 465). `false` (default) uses STARTTLS, which is required for any non-loopback host. |
| `SMTP_USER`, `SMTP_PASS` | for remote hosts | Set both or neither. Required for any non-loopback host. |
| `SITE_URL` | in production | Set `https://unoview.in` for the build and the running server. Posts from other origins are refused. |
| `TRUST_PROXY` | no | Number of trusted reverse proxies (0 to 5). See Rate limiting. |
| `CONTACT_ALLOW_TEST_SMTP` | no | `true` lets a production build use a loopback or test-capture SMTP host. For local production-build testing only. Never set it on a real deployment. |

If a required variable is missing or invalid, the endpoint answers 503, the form shows "not available right now" and the server log names the variables (names only, never values). There is no fallback inbox. In production, loopback hosts and known capture services (Mailpit, MailHog, Mailtrap, Ethereal and similar) are refused unless `CONTACT_ALLOW_TEST_SMTP=true`.

## Local development with Mailpit

1. Install Mailpit (`brew install mailpit`, or download the release for your OS from https://github.com/axllent/mailpit/releases). Run `mailpit`.
2. Copy `.env.example` to `.env.local` and set `CONTACT_TO=team@example.com`, `CONTACT_FROM=enquiries@example.net`. The defaults for host and port match Mailpit.
3. Run `npm run dev`, send an enquiry at http://localhost:3000/contact and read it at http://localhost:8025.

## Going live

1. **Choose a provider** with SMTP. Resend works: host `smtp.resend.com`, port `465`, `SMTP_SECURE=true`, user `resend`, password = your API key. Any other provider's SMTP settings work the same way.
2. **Verify the sender.** Add and verify your domain with the provider (SPF and DKIM records they give you), then set `CONTACT_FROM` to an address on that domain. Unverified senders are usually rejected or land in spam.
3. **Set the recipient** in `CONTACT_TO` to the mailbox that will handle enquiries.
4. **Check `SITE_URL`** at build time and runtime. Use `https://unoview.in` and follow the [search launch checklist](seo.md).
5. Put the variables in your host's secret store, not in the repository. Deploy, send one real test enquiry from the live site and confirm it arrives. Check spam on first send.
6. Set `TRUST_PROXY` (below) and confirm the privacy page the form links to (`/privacy`) is published.

## Abuse controls and their limits

- **Origin and type checks:** same-origin requests only, `application/json` only, body capped at 16 KB while reading, unknown fields rejected.
- **Honeypot and fill time:** a hidden field and a minimum time of 1.5 s on the form. The form itself waits out the minimum, so a fast real person is delayed, never rejected. A visitor who trips either control (for example an autofill tool that fills the hidden field) sees an error, never a false success, and nothing is sent. The fill time is reported by the browser, so it stops simple bots only.
- **Duplicates:** each form attempt has a random id. A repeat while sending gets "already being sent". After success, a repeat of the same id or identical content within 10 minutes returns the original reference without sending again. A failed attempt releases the id, so retry works.
- **Rate limiting:** in memory, sliding window. Per client: 10 attempts per 10 minutes and 5 sent enquiries per hour. Whole site: 300 attempts per 10 minutes and 60 sent enquiries per hour. Keys are keyed hashes with a per-process secret; addresses are never stored or logged. Memory is bounded.
- **Client address:** Next route handlers cannot see the socket address. With `TRUST_PROXY=0` (default) there is no trustworthy client key, so the per-client limits are skipped (a shared bucket would cap the whole site) and only the site-wide caps apply. A one-time server log line says "per-client rate limit inactive: set TRUST_PROXY". Set `TRUST_PROXY=N` when exactly N proxies you control sit in front of the app and append to `X-Forwarded-For` (the address N entries from the right is used). Setting it too high lets visitors spoof their address; setting it when no proxy exists does the same.
- **Not covered:** counters live in one process. With several instances or serverless functions each has its own counters and restarts reset them, so the real limit is higher. For those deployments add a shared rate limit at the edge (your CDN, WAF or proxy) in front of `/api/contact`. The in-memory limits are a safety net, not a complete defence.

## Privacy and logs

Logs hold an event name and a random reference such as `UV-3F9A1C0B22`, plus operator messages naming variables or SMTP error codes. No names, emails, messages or addresses. The email itself contains the enquiry, so it follows your mailbox's retention. No cookies, analytics or third-party scripts are used by the form. The only processor is your SMTP provider.

## Tests

- `npm test`: unit tests (validation, config rules, limiter, dedupe, route behaviour).
- `npm run test:e2e`: starts the site on port 4320 (`NEXT_DIST_DIR=.next-contact`), drives Chromium against `/contact` and inspects captured mail through Mailpit's API. Needs Mailpit listening on `127.0.0.1:1125` (SMTP) and `127.0.0.1:8125` (HTTP, started with `--listen 127.0.0.1:8125`). The test starts a small TCP proxy on 1126 so it can simulate the SMTP server going down. It only talks to loopback and uses example.com addresses.
- Browsers: Playwright 1.62 uses Chromium build 1234. If it is missing, run `npx playwright install chromium`.
