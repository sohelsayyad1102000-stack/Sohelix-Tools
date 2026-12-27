# Sohelix: release and growth checklist

This branch improves the existing React/Vite + Cloudflare Pages site. No production DNS or security settings are changed.

## Release gates
- Run npm ci, npm run lint, npm run build (includes loan arithmetic, social-card and SEO regression tests).
- Verify Cloudflare preview for the home page, tool routes, blog, 301 redirects, missing-route HTTP 404 and immutable hashed asset headers.
- In Search Console, verify the sohelix.com domain, submit https://sohelix.com/sitemap.xml, inspect selected URLs rendered as Googlebot, and request indexing for key updated pages. Check Pages and Core Web Vitals weekly.
- Inspect tools.sohelix.com and old URLs in Search Console. Map each actual equivalent URL before configuring domain-level redirects. Do not redirect unrelated pages or delete the old site without an inventory and approval.
- If the crawler is blocked, inspect Cloudflare security events for the verified bot and use a narrow verified-bot rule only if necessary. Do not disable sitewide protection.

## Growth strategy
Start with existing canonical pages. Avoid thin, duplicate programmatic pages; revisit after query and impression data are available.
- Image compressor: target-size (50/100 KB) use cases; verify generated file size.
- Image resizer: exact pixel dimensions; verify aspect ratio; link existing presets.
- PDF count, merge and split: document submission workflow; cross-link guides.
- WebP: compare image output size and visual quality.
- OCR: screenshot extraction, proofreading and language limits.
- QR generator: URL use cases and test scanning.
- Age/EMI/loan calculators: specific queries; avoid claims of medical or financial advice.
- Text tools: word counting, character limits and formatting.
Publish new guides only when they add an original worked example, correct limitations and a useful tool link. Track impressions, clicks, CTR, indexed pages and tool engagement. Use Search Console data for keyword volume proxies, not invented figures. Competition is visible for KB-resizing keywords; prioritize quality, not doorway pages.

## Monetization prerequisites
- Obtain the exact authorized AdSense publisher ID from the owner or verified AdSense account. Publish the seller line from AdSense as public/ads.txt, verify crawler accessibility and request review. Do not publish placeholders.
- For advertising in relevant jurisdictions, configure a Google-certified CMP in AdSense; the site's optional analytics choice is not a certified advertising CMP.
- Keep ad code off until approval and consent configuration are confirmed; reserve fixed-size slots away from uploads and downloads and measure CLS.
- Review GA4 Enhanced Measurement in the property dashboard, particularly file downloads and outbound clicks; disable tracking that could collect personal file or URL values. Preview hosts do not load the site's GA tag.
- Verify real consent behavior with Google Tag Assistant and the actual production property.
- Do not promise approval or traffic growth. Use production PageSpeed Insights and Search Console field data to monitor the release.
