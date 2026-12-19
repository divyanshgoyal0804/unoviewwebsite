# UNOview search launch checklist

## Before deployment

1. Deploy the GitHub repository root as a Next.js application. This is the local `website` folder containing `package.json`. Use `npm ci` and `npm run build`. A Node server or compatible Next.js host is needed for the contact endpoint and image optimisation.
2. Connect `unoview.in` and `www.unoview.in` to that deployment. Enable HTTPS for both and redirect HTTP to HTTPS. The app permanently redirects www to the bare domain. Disable any hosting rule that sends the bare domain back to www.
3. Check these **production** values before building and when starting the server. The public defaults in `.env.production` are versioned. Use the host's environment settings if it excludes that file. Keep SMTP secrets in the host's secret store. Do not upload your local `.env` or `.env.local`.

   ```dotenv
   SITE_URL=https://unoview.in
   ALLOW_INDEXING=true
   ```

4. Use `DEPLOY_ENV=preview` on staging builds or set `ALLOW_INDEXING=false`. Vercel and Netlify non-production environments are also detected through `VERCEL_ENV` and `CONTEXT`. For other hosts, explicitly mark previews before building. Use access controls for confidential previews. A noindex directive does not restrict visitors.
5. Rebuild after changing any SEO setting. The HTML, robots.txt and sitemap are generated during the build. Deploy the production build separately from a preview. Follow the [contact setup](contact-setup.md) to configure the same public origin at runtime.
6. Confirm the public contact details and review the product and legal pages. Keep the model-by-model compatibility wording until physical device tests support more specific claims.

## Check the deployed site

First open [the homepage](https://unoview.in/) and [the XML sitemap](https://unoview.in/sitemap.xml). If you see a parking page or a sitemap with only `/lander`, check the domain's web records against the values shown by the hosting project. Preserve all existing mail and verification records. Wait until the domain serves UNOview before submitting the sitemap.

Run the audit from a development machine with the project dependencies installed. It checks links from the homepage without JavaScript, skips external links and never submits the form. If using HTML verification, set `GOOGLE_SITE_VERIFICATION` in the terminal running the audit to check the exact token in the homepage HTML. DNS verification needs no environment variable.

```sh
npx playwright install chromium
npm run test:seo -- https://unoview.in
```

For a local production check, run `npm run build`, then `npm start`, then `npm run test:seo` in another terminal. A local `.env.local` with a localhost SITE_URL will override the public defaults, so set the two production variables explicitly for this check. A development server is intentionally excluded from search.

- Check [robots.txt](https://unoview.in/robots.txt) for an allow rule and a link to [sitemap.xml](https://unoview.in/sitemap.xml). Verify that the sitemap lists the public pages on the bare HTTPS domain. Check for hosting-level indexing restrictions if the audit reports noindex.
- Open [www with a path](https://www.unoview.in/features/live-video) and verify the redirect preserves the path. Check that the site has no deployment password or bot challenge for public pages.
- Verify the `unoview.in` domain property in [Google Search Console](https://search.google.com/search-console) using its DNS record. For a URL-prefix property, you can instead set `GOOGLE_SITE_VERIFICATION` to the HTML tag's content value at build time and redeploy. See [Google’s verification instructions](https://support.google.com/webmasters/answer/9008080).
- [Submit the sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) at `https://unoview.in/sitemap.xml`. Inspect the homepage, platform, guide and one industry page with URL Inspection. Confirm that Google can fetch each live page and that the canonical address is correct. Request indexing for the main pages. Repeat sitemap submission in [Bing Webmaster Tools](https://www.bing.com/webmasters/).
- Check mobile performance on the homepage, features and guide using [PageSpeed Insights](https://pagespeed.web.dev/). Recheck after changes to hosting, images or scripts. Local layout checks cannot establish real visitor performance.

## What to measure

Use Search Console’s Performance report with country set to India, then compare with all countries. Track non-brand queries separately from searches for UNOview. These are intended topics, not measured search volumes.

| Search topic | Page to inspect |
| --- | --- |
| Video management system, VMS software, multi-site CCTV | `/` |
| Video surveillance software for security teams | `/platform` |
| What is VMS in CCTV, VMS vs NVR or DVR | `/what-is-a-vms` |
| Centralised CCTV monitoring across branches | `/features/multi-site-monitoring` |
| Remote camera viewing, alerts, analytics, playback and health | Corresponding pages under `/features` |
| ONVIF, IP cameras, NVR and DVR compatibility | `/compatibility` |
| Warehouse, dealership, franchise or retail surveillance | Corresponding pages under `/industries` |

Review indexing weekly after launch. Once data is available, compare consecutive 28-day periods for clicks, impressions, click-through rate and average position by query and landing page. Record qualified enquiries separately. Search Console alone cannot attribute a contact form submission to a query.

Prioritise improvements where real search terms reveal unanswered questions. For example, publish an equipment test with the exact model, firmware, live viewing and playback results once verified. For a customer story, obtain permission and document the initial task, deployment and outcome. Seek links from relevant integrators who can describe actual work with UNOview. Avoid buying links or duplicating pages for every city.
