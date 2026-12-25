# Grand Hardware — Daily SEO & Quality Changelog

Ongoing log of audits, technical SEO fixes, structured data upgrades, performance work, and customer-focused feature additions for **https://grandhardware.in/**.

---

## 2026-12-25 — Local Content Hub & Quote List Coverage Sprint

### Audit Findings Identified
1. **Workspace recovery note:** Local folder `c:\Users\jibra\Downloads\remake` was missing on disk (blocking automated 2 PM cron runs after `2026-12-22`); restored cleanly from `origin/main` @ `55f9c0e`.
2. **Missing local informational landing page:** The site had no evergreen buying/selection guide targeting high-intent Kolkata searches (Grant Street, Chandni Chowk, sliding window sections, anodized vs powder-coated finishes, preparing a cutting list).
3. **Incomplete Quote List coverage:** On `products.html`, only the 12 Aluminium Sections cards had `+ Add to Quote List`; the 3 Door & Window showcase cards and 2 Hardware panels were missing quick-add buttons.
4. **Hardening:** External footer/guide links can consistently use `rel="noopener noreferrer"`.

### Implemented Improvements
- **New Local SEO Guide (`kolkata-aluminium-guide.html`):** Published a focused, zero-fluff buyer's guide covering sliding window extrusions (Top, Bottom, Runner, Inter Lock, EURO), structural/partition sections, surface finishes, and preparing an enquiry list for 37 Grant Street / Chandni Chowk — with `Article`, `BreadcrumbList`, and `FAQPage` JSON-LD schema plus deep internal links into product pages.
- **Internal Linking & Discovery:** Linked `kolkata-aluminium-guide.html` from the footer on every page, `products.html`, all 17 `products/*.html` pages, `sitemap.xml` (now **23 URLs** + image sitemap, `lastmod: 2026-12-25`), and `llms.txt`.
- **Complete Quote List Coverage:** Added `+ Add to Quote List` toggle buttons beneath all 3 Door & Window showcase cards and 2 Hardware panels on `products.html` (now all **17/17** catalog items are quotable in one click).
- **Security/Link Hygiene:** Updated footer Google Reviews link to `rel="noopener noreferrer"`.

---

## 2026-12-22 — Daily SEO & Wholesale UX Sprint

### Audit Findings Identified
1. **Truncated metadata across 22 pages:**
   - `index.html` title (62c) and description (180c) exceeded SERP limits.
   - `products.html` title (68c) and description (164c) exceeded SERP limits.
   - `about.html` (166c), `contact.html` (170c), and `products/door-window-profiles.html` (title 61c, desc 164c) exceeded limits.
   - **All 17 product pages** had mid-word sliced meta descriptions at char 160 (e.g., `"Enquire for availa"`).
2. **Outdated copy on `reviews.html`:** Hero still mentioned removing sample placeholders even though the 4 verified Google Reviews are live.
3. **Missing rich metadata & discovery files:**
   - No `og:image:width`, `og:image:height`, `og:image:alt`, or `twitter:image:alt` on any HTML page.
   - `sitemap.xml` lacked Google Image Sitemap (`xmlns:image`) entries.
   - `robots.txt` did not disallow `/scripts/`.
   - Missing `.nojekyll` (speeds up GitHub Pages deploys) and `llms.txt` (AI search discovery).
4. **Structured data gaps:**
   - `HardwareStore` schema lacked verified `GeoCoordinates` (Grant Street / Chandni Chowk, 700013).
   - `products.html` lacked `ItemList` schema listing all 17 products.
   - No `FAQPage` schema or buyer FAQ section addressing common Kolkata wholesale queries.
   - `about.html` / `contact.html` lacked `AboutPage` / `ContactPage` schema types.
5. **High-value wholesale UX opportunity:** Fabricators often order multiple sections together; no multi-item quote list existed.

### Implemented Improvements
- **Titles & Meta Descriptions:** Added `trimMetaDesc()` (clean word-boundary trimming ≤155c) and tightened all page titles to ≤60c across all 24 HTML files.
- **OG / Twitter Rich Tags:** Added `og:image:width`, `og:image:height`, `og:image:alt`, and `twitter:image:alt` across every page.
- **Schema.org Upgrades:**
  - Added `GeoCoordinates` (`22.5651, 88.3533`) to `HardwareStore`.
  - Added `ItemList` (all 17 products) to `products.html`.
  - Added `AboutPage` (`about.html`) and `ContactPage` (`contact.html`).
  - Added `FAQPage` JSON-LD + zero-JS accessible `<details>/<summary>` FAQ accordion on `products.html` and `contact.html`.
- **Technical SEO Files:**
  - Upgraded `sitemap.xml` to include `<image:image>` tags and `lastmod: 2026-12-22`.
  - Updated `robots.txt` with `Disallow: /scripts/`.
  - Added `.nojekyll` and `llms.txt`.
- **Updated `reviews.html` Copy:** Refreshed hero & meta description to reflect the 4 genuine live Google reviews.
- **New Feature — Multi-Item Wholesale Quote List:** Added `"+ Add to Quote List"` toggle buttons on `products.html` and all 17 `products/*.html` pages, backed by `localStorage`, a floating Quote List pill counter, and a slide-up/modal drawer where buyers enter lengths/quantities and send one consolidated enquiry on WhatsApp or Email.
- **QA UI Polish:** Removed duplicate native `<input type="search">` clear icon beside the custom clear button, and added `white-space: nowrap` to `.nav a` so desktop navigation links never wrap awkwardly onto two lines.

### Remaining Opportunities (Next Runs)
- **Confirm exact store opening hours** from the owner to add `openingHoursSpecification` schema and display exact timings on `contact.html` & footer.
- **Unique product photography:** Replace shared photos across duplicate pairs (`top-section` / `bottom-section` / `runner`, `angle` / `square-tube` / `aluminium-channels`, `a-section` / `muslim`, `euro-section` / `window-profiles`) once real shop photos are supplied.
- **Product specifications:** Add verified alloy grades, wall thicknesses, standard lengths (e.g., 12 ft / 16 ft), and finish swatches when confirmed by the owner.
- **Search Console / GBP:** Submit `https://grandhardware.in/sitemap.xml` in Google Search Console and consider connecting Google Business Profile / Places API for automated live review sync.
- **Optional Cloudflare proxy:** Front GitHub Pages with Cloudflare free tier for long-lived immutable asset caching (`Cache-Control`), Brotli, and security headers (`HSTS`, `X-Content-Type-Options`, `CSP`).
- **Local landing content:** Add a concise Grant Street / Chandni Chowk Aluminium Guide or care/selection FAQ article targeting long-tail searches in West Bengal.
