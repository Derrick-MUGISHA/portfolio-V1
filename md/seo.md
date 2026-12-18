# Search release checklist

## Before deployment

1. Choose one public HTTPS origin. Set `SITE_URL` before the build and redirect any other domains to the same path on that origin. Keep preview deployments private or use the host’s preview noindex setting.
2. Run the [production checks](../README.md#verify-a-production-build). The script reads generated HTML, robots.txt and sitemap.xml. It checks unique titles and descriptions, canonical and Open Graph URLs, Twitter cards, homepage project links and the identity of Person and BlogPosting records.
3. When adding a public static route, update [the sitemap](../app/sitemap.ts) and [the expected route list](../scripts/check-seo.mjs). Keep redirects, API endpoints and admin pages out of the sitemap. Admin URLs use an HTTP noindex header. Authentication is handled separately.
4. Check each article’s displayed date, headline, author and image against its source. Give each project a specific description. For a stronger case study, explain the problem, your role, one engineering tradeoff and an outcome you can demonstrate. Link to relevant work from articles where it helps the reader.

## After deployment

- Open [robots.txt](https://derr1ck.vercel.app/robots.txt) and [sitemap.xml](https://derr1ck.vercel.app/sitemap.xml) on the chosen domain. Confirm the sitemap uses the production origin and each listed URL loads directly without sign-in or a redirect.
- Check that `/Home` redirects permanently to `/`, `/admin/login` returns an `X-Robots-Tag` containing `noindex`, and nonexistent project and article IDs return 404.
- Verify ownership in [Google Search Console](https://search.google.com/search-console) and [Bing Webmaster Tools](https://www.bing.com/webmasters/). Submit `/sitemap.xml` in both. The Google verification tag is in `app/layout.tsx`. Confirm it belongs to the selected property.
- Use Google URL Inspection on the homepage, one project and one article. Compare the rendered content and Google-selected canonical with the intended page. Request indexing for important new pages.
- Test an article in [Rich Results Test](https://search.google.com/test/rich-results) and the homepage in [Schema Markup Validator](https://validator.schema.org/). Run [PageSpeed Insights](https://pagespeed.web.dev/) on mobile and desktop. Check whether the loading screen, WebGL or fonts delay the main content.

## Track results

Record the deployment date. Compare consecutive 28-day periods in Search Console by page and query. Separate searches for Derrick’s name from service and technology queries. Investigate excluded URLs first. For pages with impressions and few clicks, compare the title and introduction with the actual query. For pages with little visibility, review internal links and add useful first-hand details.

A sitemap helps discovery. It cannot guarantee indexing or a particular position. See Google’s [SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide), [canonical URL guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) and [Bing’s sitemap guide](https://www.bing.com/webmasters/help/sitemaps-3b5cf6ed).
