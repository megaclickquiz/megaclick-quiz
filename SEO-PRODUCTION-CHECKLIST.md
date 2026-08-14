# MegaClick Production SEO Checklist

## Before deploy

- Set `NEXT_PUBLIC_SITE_URL` to the production origin.
- Run `npm install`.
- Run `npm run validate:translations`.
- Run `npm run validate:seo`.
- Run `npm run build`.

## After deploy

Check these public endpoints:

- `/robots.txt`
- `/sitemap.xml`
- `/he`
- `/en`
- `/ar`
- `/es`

In Google Search Console:

1. Keep the submitted sitemap.
2. Inspect representative localized URLs.
3. Confirm the live test says the URL is available to Google and indexing is allowed.
4. Test canonical and localized alternates after the deployment.

Do not submit repeated indexing requests for every localized URL. Use the sitemap for discovery and reserve manual requests for the most important pages.

SEO metadata, structured data, canonical URLs, hreflang and sitemaps help Google crawl and understand the site; they do not guarantee indexing or a particular ranking.
