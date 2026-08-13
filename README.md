# MegaClick

MegaClick is a Next.js application for creating interactive games, quizzes and experiences.

## SEO / multilingual setup

The public site uses language-specific URLs such as `/he`, `/en`, `/ar`, and `/es`.

The production SEO setup includes:

- Self-referencing canonical URLs for every localized page.
- Bidirectional `hreflang` alternatives for all supported languages.
- `x-default` pointing to the English version.
- Localized page titles and meta descriptions.
- `WebSite`, `Organization`, `WebPage`, and visible-FAQ structured data on the localized home pages.
- A generated `robots.txt` that allows crawling and points to the sitemap.
- A generated sitemap focused on the public product pages that should be discovered through Search.
- No synthetic `lastmod`, `priority`, or `changefreq` values in the sitemap.
- Strict production TypeScript and ESLint checks so deployment errors are not silently ignored.

The sitemap is served at:

`/sitemap.xml`

Robots instructions are served at:

`/robots.txt`

## Deployment

Set `NEXT_PUBLIC_SITE_URL` in production to the canonical public origin, for example:

`https://megaclick-quiz.vercel.app`

Then run:

```bash
npm install
npm run build
npm run start
```

For Vercel, deploy the project normally and keep the production environment variable aligned with the deployed canonical origin.

## Important SEO note

SEO metadata, canonical URLs, `hreflang`, structured data and sitemaps help Google crawl and understand the site, but they cannot guarantee indexing or a particular ranking position. Google decides which pages to index and which results to show based on many signals.
