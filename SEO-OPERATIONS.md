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

## December 28 growth release
- Prioritize explicit pixel + KB queries for application photos and signatures. Example 200×230 pixels / 20–50 KB and 140×60 pixels / 10–20 KB are common search intents, not verified rules for every examination. Competitors include SignatureResizer, Worksathi, PixelKit and 10.tools. Search results indicate active competition, not measured volume or difficulty. Confirm opportunities using Search Console impressions after discovery and independent keyword data before scaling.
- Two new canonical tools provide actual fixed canvas dimensions and bounded JPEG compression. They flag below-minimum results rather than padding files. Output uses decimal KB (1000 bytes) and does not guarantee application acceptance or DPI metadata.
- Existing image, PDF and OCR metadata now targets task-specific queries; important limitations are visible. Keep variants out of the sitemap to avoid duplicate content.
- IndexNow: public ownership key, production-only content manifest, GitHub workflow on main pushes and a six-hour recovery schedule. Verify the deploy SHA before a push notification. Compare the last successful notification's manifest; submit current changed URLs and removed canonical URLs only. Initial run or expired cache submits the entire sitemap once. HTTP 200/202 means receipt, not ranking or indexing. Google Search Console submissions remain separate.
- AdSense: ads.txt contains the existing authorized publisher entry, legal pages are linked and indexable, and advertisements remain disabled. Account approval and certified CMP must be verified in AdSense before enabling ads. Do not treat optional analytics consent as ad consent.
