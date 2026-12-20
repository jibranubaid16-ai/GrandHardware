/**
 * Grand Hardware — Static Site Generator (zero dependencies)
 * Generates all root pages, 17 clean SEO product pages (/products/<slug>.html),
 * legacy product-detail.html fallback, 404.html, robots.txt, and sitemap.xml.
 */

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { SITE_CONFIG, PRODUCTS_DATA, getRelatedProducts } = require("../products-data.js");

const SITE_URL = "https://grandhardware.in";
const LASTMOD = "2026-12-20";
const GA4_ID = "G-HH9H60R9M6";
const OG_IMAGE = `${SITE_URL}/assets/images/grand-hardware-og.jpg`;

function esc(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function ga4Snippet() {
  return `  <!-- Google tag (gtag.js) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=${GA4_ID}"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${GA4_ID}');
  </script>`;
}

function buildHead({ title, description, canonical, base = "", ogType = "website", ogImage = OG_IMAGE, schema = null, extraMeta = "" }) {
  const jsonLd = schema
    ? `\n  <script type="application/ld+json">\n${JSON.stringify(schema, null, 2)
        .split("\n")
        .map((l) => "  " + l)
        .join("\n")}\n  </script>`
    : "";

  return `<head>
${ga4Snippet()}
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#14181E">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${esc(canonical)}">
${extraMeta}
  <!-- Open Graph -->
  <meta property="og:type" content="${ogType}">
  <meta property="og:site_name" content="Grand Hardware">
  <meta property="og:locale" content="en_IN">
  <meta property="og:url" content="${esc(canonical)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${esc(ogImage)}">

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${esc(ogImage)}">

  <!-- Geo Metadata -->
  <meta name="geo.region" content="IN-WB">
  <meta name="geo.placename" content="Kolkata">

  <!-- Icons & Manifest -->
  <link rel="icon" href="${base}favicon.ico" sizes="any">
  <link rel="icon" type="image/svg+xml" href="${base}favicon.svg">
  <link rel="icon" type="image/png" sizes="32x32" href="${base}favicon-32x32.png">
  <link rel="icon" type="image/png" sizes="16x16" href="${base}favicon-16x16.png">
  <link rel="apple-touch-icon" sizes="180x180" href="${base}apple-touch-icon.png">
  <link rel="manifest" href="${base}site.webmanifest">

  <!-- Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">

  <link rel="stylesheet" href="${base}style.css">${jsonLd}
</head>`;
}

function buildHeader(active, base = "") {
  const link = (key, href, label) =>
    `<a${active === key ? ' class="active" aria-current="page"' : ""} href="${base}${href}">${label}</a>`;
  return `  <a class="skip-link" href="#main-content">Skip to main content</a>
  <div class="utility-bar">
    <div class="container utility-bar__inner">
      <span class="utility-bar__hide-sm">Authorised Dealer: ALOM Extrusions &middot; Serving Kolkata Since 1990</span>
      <div class="utility-bar__links">
        <a href="tel:${SITE_CONFIG.phoneRaw}">
          <img class="icon icon--sm icon--invert" src="${base}assets/icons/phone.svg" width="15" height="15" alt="">
          ${SITE_CONFIG.phoneDisplay}
        </a>
        <a href="${SITE_CONFIG.mapsSearchUrl}" target="_blank" rel="noopener">
          <img class="icon icon--sm icon--invert" src="${base}assets/icons/map-pin.svg" width="15" height="15" alt="">
          37 Grant Street, Kolkata
        </a>
      </div>
    </div>
  </div>
  <header class="site-header">
    <div class="container nav-wrap">
      <a class="brand" href="${base}index.html">
        <img src="${base}assets/images/grand-hardware-logo.webp" width="46" height="46" alt="Grand Hardware — House of Aluminium logo">
        <span class="brand-text">
          <strong>Grand Hardware</strong>
          <small>House of Aluminium</small>
        </span>
      </a>
      <button class="menu-button" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="main-nav">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        <span>Menu</span>
      </button>
      <nav class="nav" id="main-nav" aria-label="Main navigation">
        ${link("home", "index.html", "Home")}
        ${link("products", "products.html", "Products")}
        ${link("about", "about.html", "About")}
        ${link("reviews", "reviews.html", "Reviews")}
        ${link("contact", "contact.html", "Contact")}
        <a class="nav-cta" href="${base}contact.html#inquiry">Get a Quote</a>
      </nav>
    </div>
  </header>`;
}

function buildFooter(base = "") {
  return `  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <a class="footer-brand" href="${base}index.html">
            <img src="${base}assets/images/grand-hardware-logo.webp" width="44" height="44" alt="Grand Hardware logo">
            <span>
              <strong>Grand Hardware</strong>
              <small>House of Aluminium</small>
            </span>
          </a>
          <p>Trusted aluminium profiles, sections, channels and hardware fittings supplier in Kolkata since 1990. Authorised dealer of ALOM Extrusions Limited.</p>
        </div>
        <div>
          <h3>Quick Links</h3>
          <ul class="footer-links">
            <li><a href="${base}index.html">Home</a></li>
            <li><a href="${base}products.html">Product Catalog</a></li>
            <li><a href="${base}about.html">About Us</a></li>
            <li><a href="${base}reviews.html">Google Reviews</a></li>
            <li><a href="${base}contact.html">Contact &amp; Quote</a></li>
          </ul>
        </div>
        <div>
          <h3>Categories</h3>
          <ul class="footer-links">
            <li><a href="${base}products.html?category=Aluminium%20Sections">Aluminium Sections</a></li>
            <li><a href="${base}products.html?category=Door%20%26%20Window%20Profiles">Door &amp; Window Profiles</a></li>
            <li><a href="${base}products.html?category=Hardware%20Fittings">Hardware Fittings</a></li>
            <li><a href="${base}contact.html#inquiry">Bulk &amp; Wholesale Enquiries</a></li>
          </ul>
        </div>
        <div>
          <h3>Store &amp; Contact</h3>
          <ul class="footer-links">
            <li><a href="${SITE_CONFIG.mapsSearchUrl}" target="_blank" rel="noopener">37 Grant Street, Near Elite Cinema<br>(Opp. Hotel Heera), Dharmatala<br>Kolkata 700013, West Bengal</a></li>
            <li><a href="tel:${SITE_CONFIG.phoneRaw}">${SITE_CONFIG.phoneDisplay}</a></li>
            <li><a href="https://wa.me/${SITE_CONFIG.whatsappNumber}" target="_blank" rel="noopener">Chat on WhatsApp</a></li>
            <li><a href="mailto:${SITE_CONFIG.email}">${SITE_CONFIG.email}</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; <span data-current-year>2026</span> Grand Hardware. All rights reserved.</span>
        <span>37 Grant Street, Dharmatala, Kolkata 700013 &middot; Call to confirm store hours</span>
      </div>
    </div>
  </footer>
  <button id="scrollToTopBtn" class="scroll-top-btn" type="button" aria-label="Scroll to top">&uarr;</button>`;
}

function buildQuoteModal(base = "") {
  return `  <div id="quoteModal" class="modal-overlay" aria-hidden="true">
    <div class="modal-container" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
      <button class="modal-close" id="closeQuoteModalBtn" type="button" aria-label="Close quote modal">&times;</button>
      <div class="modal-header">
        <p class="eyebrow">Grand Hardware Enquiry</p>
        <h3 id="modalTitle">Request a Product Quote</h3>
        <p>Share your lengths, quantities or finish preference. Our Kolkata team will reply with availability and pricing.</p>
      </div>
      <form class="contact-form modal-form" id="quoteModalForm">
        <label class="full-width">Selected Product
          <input type="text" id="quoteProductName" name="product" value="Aluminium Sections &amp; Profiles" readonly>
        </label>
        <label>Your Name
          <input name="name" type="text" placeholder="e.g. Rajesh Mondal" autocomplete="name" required>
        </label>
        <label>Phone / WhatsApp
          <input name="phone" type="tel" placeholder="+91 98765 43210" autocomplete="tel" required>
        </label>
        <label class="full-width">Email (Optional)
          <input name="email" type="email" placeholder="you@example.com" autocomplete="email">
        </label>
        <label class="full-width">Requirements &amp; Quantities
          <textarea name="text" rows="4" placeholder="Mention required section, length, quantity or finish..." required></textarea>
        </label>
        <div class="contact-actions">
          <button class="btn btn-whatsapp" type="button" data-modal-submit="whatsapp">
            <img class="icon" src="${base}assets/icons/whatsapp.svg" width="18" height="18" alt="">Send via WhatsApp
          </button>
          <button class="btn btn-outline" type="button" data-modal-submit="email">
            <img class="icon" src="${base}assets/icons/gmail.svg" width="18" height="18" alt="">Send via Email
          </button>
        </div>
      </form>
    </div>
  </div>`;
}

function buildProductCard(product, base = "") {
  const href = `${base}products/${product.slug}.html`;
  return `          <article class="product-card">
            <div class="product-image">
              ${product.isAluminiumSection ? '<span class="product-badge">Aluminium Section</span>' : ""}
              <a href="${href}" tabindex="-1" aria-hidden="true">
                <img src="${base}${product.image}" alt="${esc(product.alt)}" width="${product.imageWidth}" height="${product.imageHeight}" loading="lazy" decoding="async">
              </a>
            </div>
            <div class="product-card-body">
              <span class="card-category">${esc(product.category)}</span>
              <h3><a href="${href}">${esc(product.name)}</a></h3>
              <p class="card-short-desc">${esc(product.shortDesc)}</p>
              <div class="card-footer-actions">
                <a href="${href}" class="btn btn-dark btn-sm btn-block">View Details &rarr;</a>
              </div>
            </div>
          </article>`;
}

function buildContactPanel(base = "") {
  return `      <div class="container contact-panel">
        <div class="contact-copy">
          <p class="eyebrow eyebrow--light">Direct Wholesale &amp; Retail Support</p>
          <h2>Need help selecting the right section?</h2>
          <p>From a single window channel to a complete fabrication list, share your requirement with our Grant Street desk for practical guidance and quick availability checks.</p>
          <div class="hero-actions" style="margin-top:0">
            <a class="btn btn-whatsapp" href="https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent("Hello Grand Hardware, I would like to enquire about aluminium profiles and hardware fittings.")}" target="_blank" rel="noopener">
              <img class="icon" src="${base}assets/icons/whatsapp.svg" width="18" height="18" alt="">WhatsApp Us
            </a>
            <a class="btn btn-outline-light" href="tel:${SITE_CONFIG.phoneRaw}">
              <img class="icon icon--invert" src="${base}assets/icons/phone.svg" width="18" height="18" alt="">Call ${SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </div>
        <aside class="contact-card">
          <p class="availability"><span class="availability-dot" aria-hidden="true"></span>Ready to assist with your requirement</p>
          <div class="contact-stats">
            <p><strong>500+</strong><span>Products in range</span></p>
            <p><strong>Since 1990</strong><span>Serving Kolkata</span></p>
          </div>
          <div class="contact-links">
            <a href="tel:${SITE_CONFIG.phoneRaw}">
              <img class="icon icon--invert" src="${base}assets/icons/phone.svg" width="18" height="18" alt="">
              ${SITE_CONFIG.phoneDisplay}
            </a>
            <a href="mailto:${SITE_CONFIG.email}">
              <img class="icon" src="${base}assets/icons/gmail.svg" width="18" height="18" alt="">
              ${SITE_CONFIG.email}
            </a>
            <a href="${SITE_CONFIG.mapsSearchUrl}" target="_blank" rel="noopener">
              <img class="icon icon--invert" src="${base}assets/icons/map-pin.svg" width="18" height="18" alt="">
              37 Grant Street, Kolkata 700013
            </a>
          </div>
        </aside>
      </div>`;
}

function buildInquiryForm(base = "") {
  return `      <div class="contact-form-wrap" id="inquiry">
        <h3>Send Your Requirement</h3>
        <p>Fill in your details and choose WhatsApp or email to send your list directly to Grand Hardware, Kolkata.</p>
        <form class="contact-form">
          <label>Your Name
            <input name="name" type="text" placeholder="e.g. Rajesh Mondal" autocomplete="name" required>
          </label>
          <label>Phone / WhatsApp
            <input name="phone" type="tel" placeholder="+91 98765 43210" autocomplete="tel" required>
          </label>
          <label>Email (Optional)
            <input name="email" type="email" placeholder="you@example.com" autocomplete="email">
          </label>
          <label>Interested In
            <select name="interest">
              <option>Aluminium sections &amp; profiles</option>
              <option>Door &amp; window profiles</option>
              <option>Hardware fittings</option>
              <option>Bulk / wholesale order</option>
            </select>
          </label>
          <label class="full-width">Your Requirement
            <textarea name="text" rows="4" placeholder="Share product name, approximate size, quantity or finish..." required></textarea>
          </label>
          <div class="contact-actions">
            <button class="btn btn-whatsapp" type="button" data-contact-action="whatsapp">
              <img class="icon" src="${base}assets/icons/whatsapp.svg" width="18" height="18" alt="">Send on WhatsApp
            </button>
            <button class="btn btn-outline" type="button" data-contact-action="email">
              <img class="icon" src="${base}assets/icons/gmail.svg" width="18" height="18" alt="">Send via Email
            </button>
          </div>
        </form>
      </div>`;
}

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "HardwareStore",
  name: "Grand Hardware",
  alternateName: "Grand Hardware — House of Aluminium",
  description: "Supplier and authorised dealer of ALOM Extrusions offering aluminium profiles, architectural sections, channels, sliding tracks and hardware fittings in Kolkata since 1990.",
  url: `${SITE_URL}/`,
  image: OG_IMAGE,
  logo: `${SITE_URL}/assets/icons/icon-512.png`,
  telephone: "+91-82405-22314",
  email: SITE_CONFIG.email,
  foundingDate: "1990",
  address: {
    "@type": "PostalAddress",
    streetAddress: "37 Grant Street, Near Elite Cinema, Opp. Hotel Heera, Dharmatala",
    addressLocality: "Kolkata",
    addressRegion: "West Bengal",
    postalCode: "700013",
    addressCountry: "IN"
  },
  areaServed: [
    { "@type": "City", name: "Kolkata" },
    { "@type": "State", name: "West Bengal" },
    { "@type": "Country", name: "India" }
  ],
  hasMap: SITE_CONFIG.mapsSearchUrl
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Grand Hardware",
  url: `${SITE_URL}/`,
  description: "Architectural aluminium profiles, sections and hardware fittings supplier in Kolkata."
};

function writeFile(relPath, content) {
  const fullPath = path.join(process.cwd(), relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content, "utf8");
}

// --------------------------------------------------------------------------
// 1. INDEX.HTML — Redesigned Architectural Homepage
// --------------------------------------------------------------------------
const featuredIds = [
  "top-section",
  "bottom-section",
  "runner",
  "inter-lock",
  "euro-section",
  "angle",
  "square-tube",
  "kitchen-fittings"
];
const featuredProducts = featuredIds
  .map((id) => PRODUCTS_DATA.find((p) => p.id === id))
  .filter(Boolean);

const indexHtml = `<!doctype html>
<html lang="en">
${buildHead({
  title: "Grand Hardware | Aluminium Profiles & Suppliers in Kolkata",
  description: "Grand Hardware is Kolkata's trusted supplier of aluminium profiles, sections, channels, sliding tracks and hardware fittings since 1990. Authorised ALOM dealer at Grant Street.",
  canonical: `${SITE_URL}/`,
  schema: { "@context": "https://schema.org", "@graph": [localBusinessSchema, websiteSchema] }
})}
<body>
${buildHeader("home")}
  <main id="main-content">
    <section class="hero">
      <div class="hero-glow" aria-hidden="true"></div>
      <div class="container hero-grid">
        <div>
          <span class="hero-badge"><span class="hero-badge-dot" aria-hidden="true"></span>Serving Kolkata Since 1990 &middot; ALOM Authorised Dealer</span>
          <h1>Architectural <span>Aluminium</span> &amp; Hardware Fittings in Kolkata.</h1>
          <p class="hero-lead">Quality aluminium profiles, sections, channels, sliding tracks and hardware fittings for homeowners, fabricators, architects and commercial projects — retail and bulk wholesale under one roof.</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="products.html">Explore Product Catalog &rarr;</a>
            <a class="btn btn-outline-light" href="#inquiry">Request a Quote</a>
          </div>
          <a class="hero-location" href="${SITE_CONFIG.mapsSearchUrl}" target="_blank" rel="noopener">
            <img class="icon icon--sm icon--invert" src="assets/icons/map-pin.svg" width="15" height="15" alt="">
            <span>37 Grant Street, Near Elite Cinema (Opp. Hotel Heera), Kolkata 700013</span>
          </a>
        </div>
        <div class="hero-media">
          <figure class="hero-card hero-card--main">
            <img src="assets/images/grand-hardware-shopfront-kolkata.webp" width="1200" height="900" alt="Grand Hardware storefront on Grant Street Kolkata — Authorised Dealer of ALOM Extrusions" fetchpriority="high" decoding="async">
            <figcaption>Grand Hardware Storefront &middot; 37 Grant Street, Kolkata</figcaption>
          </figure>
          <figure class="hero-card hero-card--sub">
            <img src="assets/images/grand-hardware-aluminium-stock.webp" width="1000" height="750" alt="Stacked architectural aluminium sections in stock at Grand Hardware Kolkata" decoding="async">
            <figcaption>In-Stock Extrusions</figcaption>
          </figure>
          <figure class="hero-card hero-card--sub">
            <img src="assets/images/aluminium-extrusions-detail.webp" width="1400" height="934" alt="Close-up of precision extruded aluminium profile cross-sections" decoding="async">
            <figcaption>Architectural Profiles</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section class="trust-strip" aria-label="Business highlights">
      <div class="container trust-grid">
        <div class="trust-item">
          <strong>Since 1990</strong>
          <span>Over three decades serving Kolkata</span>
        </div>
        <div class="trust-item">
          <strong>500+ Products</strong>
          <span>Aluminium profiles &amp; hardware range</span>
        </div>
        <div class="trust-item">
          <strong>Retail &amp; Wholesale</strong>
          <span>Single sections to bulk project lists</span>
        </div>
        <div class="trust-item">
          <strong>Pan-India Dispatch</strong>
          <span>Support beyond Kolkata &amp; West Bengal</span>
        </div>
      </div>
    </section>

    <section class="section section--alt" id="categories">
      <div class="container">
        <div class="section-header">
          <div>
            <p class="eyebrow">Product Categories</p>
            <h2>Browse by aluminium &amp; hardware range</h2>
            <p>Find the right profile category for residential renovations, commercial glazing or fabrication work.</p>
          </div>
          <a class="btn btn-outline" href="products.html">View All 17 Listed Items &rarr;</a>
        </div>
        <div class="category-grid">
          <a class="category-card" href="products.html?category=Aluminium%20Sections">
            <span class="category-icon" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><rect x="7" y="7" width="10" height="10"/></svg>
            </span>
            <h3>Aluminium Sections</h3>
            <p>Top, bottom, A section, runner, inter lock, T-clip, angles, square tubes, Muslim and EURO sections.</p>
            <span class="category-link">Browse Sections &rarr;</span>
          </a>
          <a class="category-card" href="products.html?category=Door%20%26%20Window%20Profiles">
            <span class="category-icon" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="1"/><line x1="12" y1="3" x2="12" y2="21"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/></svg>
            </span>
            <h3>Door &amp; Window Profiles</h3>
            <p>Complete window frames, commercial swing doors and 2-track / 3-track sliding profile systems.</p>
            <span class="category-link">Explore Profiles &rarr;</span>
          </a>
          <a class="category-card" href="products.html?category=Hardware%20Fittings">
            <span class="category-icon" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
            </span>
            <h3>Hardware Fittings</h3>
            <p>Door &amp; window handles, hinges, sliding rollers, friction stays and modular kitchen storage fittings.</p>
            <span class="category-link">Shop Fittings &rarr;</span>
          </a>
          <a class="category-card category-card--dark" href="#inquiry">
            <span class="category-icon" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
            </span>
            <h3>Bulk &amp; Wholesale</h3>
            <p>Supplying contractors, interior teams and fabricators with custom lengths and project pricing.</p>
            <span class="category-link">Request Quote &rarr;</span>
          </a>
        </div>
      </div>
    </section>

    <section class="section" id="featured-products">
      <div class="container">
        <div class="section-header">
          <div>
            <p class="eyebrow">Featured Catalog</p>
            <h2>Popular aluminium profiles &amp; hardware</h2>
            <p>Click any product to view applications, finishes, an interactive 3D profile preview and send a direct enquiry.</p>
          </div>
          <a class="btn btn-dark" href="products.html">Full Catalog &rarr;</a>
        </div>
        <div class="product-grid">
${featuredProducts.map((p) => buildProductCard(p)).join("\n")}
        </div>
      </div>
    </section>

    <section class="section section--alt" id="about">
      <div class="container split-grid">
        <div>
          <p class="eyebrow">About Grand Hardware</p>
          <h2 style="font-size:clamp(28px,3.6vw,42px)">Practical aluminium guidance, backed by dependable stock.</h2>
          <p style="margin:16px 0 0;color:var(--muted);font-size:16px">Located at 37 Grant Street in central Kolkata, Grand Hardware has helped homeowners, fabricators and project buyers source reliable aluminium sections and hardware since 1990.</p>
          <ul class="feature-list">
            <li>
              <span class="feature-check" aria-hidden="true">&#10003;</span>
              <div><strong>Authorised ALOM Extrusions Dealer</strong><span>Genuine architectural extrusions backed by an established Kolkata storefront.</span></div>
            </li>
            <li>
              <span class="feature-check" aria-hidden="true">&#10003;</span>
              <div><strong>Clear Material Guidance</strong><span>Straightforward help choosing matching tracks, sections, rollers and hardware.</span></div>
            </li>
            <li>
              <span class="feature-check" aria-hidden="true">&#10003;</span>
              <div><strong>Retail &amp; Wholesale Flexibility</strong><span>Whether you need one replacement length or a bulk order list, we assist directly.</span></div>
            </li>
          </ul>
          <a class="btn btn-outline" href="about.html">Learn More About Us &rarr;</a>
        </div>
        <figure class="media-frame">
          <video muted loop playsinline preload="none" poster="assets/video/aluminium-installation-poster.webp" data-lazy-src="assets/video/aluminium-installation.mp4" aria-label="Aluminium processing and installation work">
          </video>
          <figcaption>Aluminium Materials in Action &middot; Fabrication &amp; Installation</figcaption>
        </figure>
      </div>
    </section>

    <section class="section section--dark">
      <div class="container split-grid">
        <div class="supply-copy">
          <p class="eyebrow eyebrow--light">Built for Fabricators &amp; Projects</p>
          <h2 style="font-size:clamp(28px,3.6vw,42px)">Profiles, fittings and advice in one stop.</h2>
          <p>Avoid mismatched hardware or wasted trips. Share your measurement sheet or profile list before you visit and our team will confirm stock and matching accessories.</p>
          <div class="supply-points">
            <div class="supply-point">
              <strong>Custom Length Support</strong>
              <span>Ask our desk for cutting and sizing options</span>
            </div>
            <div class="supply-point">
              <strong>Finish Options</strong>
              <span>Mill, anodized &amp; powder-coated on enquiry</span>
            </div>
          </div>
          <a class="btn btn-primary" href="#inquiry">Send Your List &rarr;</a>
        </div>
        <figure class="media-frame media-frame--dark media-frame--tall">
          <img src="assets/images/aluminium-warehouse-kolkata.webp" width="1200" height="578" alt="Aluminium extrusion warehouse stock ready for dispatch" loading="lazy" decoding="async">
          <figcaption>Wholesale Aluminium Profiles &amp; Supply Readiness</figcaption>
        </figure>
      </div>
    </section>

    <section class="section section--alt" id="reviews">
      <div class="container">
        <div class="section-header section-header--center">
          <p class="eyebrow">Customer Trust</p>
          <h2>Verified reviews live on Google</h2>
          <p>We do not publish edited or placeholder testimonials on our website. Read authentic feedback from real customers directly on Google Maps.</p>
        </div>
        <div class="google-review-card">
          <div>
            <span class="google-badge">
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
              Google Business Profile
            </span>
            <h3>Check genuine reviews of Grand Hardware on Google</h3>
            <p>View customer ratings, storefront photos, directions and real experiences posted directly on our Google Maps listing for 37 Grant Street, Kolkata.</p>
            <div class="google-review-actions">
              <a class="btn btn-dark" href="${SITE_CONFIG.googleReviewsUrl}" target="_blank" rel="noopener">View on Google Maps &rarr;</a>
              <a class="btn btn-outline" href="reviews.html">More About Reviews</a>
            </div>
            <p class="review-note">Tip: We removed all placeholder testimonials from our site so you only see verified third-party feedback.</p>
          </div>
          <div class="trust-pillars">
            <div class="trust-pillar">
              <strong>Real Storefront Since 1990</strong>
              <span>Visit us in person at 37 Grant Street, Dharmatala, Kolkata.</span>
            </div>
            <div class="trust-pillar">
              <strong>Authorised Dealer</strong>
              <span>ALOM Extrusions Limited signboard &amp; genuine supply chain.</span>
            </div>
            <div class="trust-pillar">
              <strong>Transparent Enquiries</strong>
              <span>Direct WhatsApp &amp; phone confirmation for stock and current rates.</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--dark" id="contact">
${buildContactPanel()}
      <div class="container">
${buildInquiryForm()}
      </div>
    </section>
  </main>
${buildFooter()}
  <script src="script.js"></script>
</body>
</html>
`;
writeFile("index.html", indexHtml);

// --------------------------------------------------------------------------
// 2. PRODUCTS.HTML — Statically Populated SEO Catalog
// --------------------------------------------------------------------------
const catalogSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Grand Hardware Aluminium Sections & Profiles Catalog",
  url: `${SITE_URL}/products.html`,
  description: "Complete catalog of aluminium sections, door and window profiles, sliding tracks and hardware fittings in Kolkata.",
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Products", item: `${SITE_URL}/products.html` }
    ]
  }
};

const productsHtml = `<!doctype html>
<html lang="en">
${buildHead({
  title: "Aluminium Sections, Profiles & Hardware Catalog | Grand Hardware",
  description: "Browse aluminium sections, sliding window tracks, EURO sections, angles, square tubes, door profiles and hardware fittings at Grand Hardware, Kolkata.",
  canonical: `${SITE_URL}/products.html`,
  schema: catalogSchema
})}
<body>
${buildHeader("products")}
  <main id="main-content">
    <section class="page-hero">
      <div class="container">
        <p class="eyebrow eyebrow--light">Architectural &amp; Industrial Range</p>
        <h1>Aluminium Sections, Profiles &amp; Hardware</h1>
        <p>Search and filter our online catalog of aluminium profiles, door and window extrusions and hardware fittings stocked in Kolkata.</p>
        <div class="catalog-controls">
          <div class="search-box">
            <svg class="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input type="search" id="searchInput" placeholder="Search e.g. Top, Runner, Angle, EURO..." aria-label="Search aluminium products">
            <button type="button" id="clearSearchBtn" class="clear-search-btn" aria-label="Clear search" style="display:none">&times;</button>
          </div>
          <div class="filter-tabs" role="tablist" aria-label="Filter products by category">
            <button type="button" class="filter-tab active" data-category="all" role="tab" aria-selected="true">All Products (${PRODUCTS_DATA.length})</button>
            <button type="button" class="filter-tab" data-category="Aluminium Sections" role="tab" aria-selected="false">Aluminium Sections</button>
            <button type="button" class="filter-tab" data-category="Door & Window Profiles" role="tab" aria-selected="false">Door &amp; Window Profiles</button>
            <button type="button" class="filter-tab" data-category="Hardware Fittings" role="tab" aria-selected="false">Hardware Fittings</button>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="catalog-header-meta">
          <h2 id="catalogCategoryTitle">All Aluminium &amp; Hardware Products</h2>
          <p id="catalogResultsCount">Showing ${PRODUCTS_DATA.length} products</p>
        </div>
        <div class="product-grid" id="productGrid">
${PRODUCTS_DATA.map((p) => buildProductCard(p)).join("\n")}
        </div>
        <div id="emptyState" class="empty-state" style="display:none">
          <h3>No matching products found</h3>
          <p>We couldn't find any item matching your search. Try searching for "Top", "Runner", "Angle", "EURO" or reset filters.</p>
          <button type="button" id="resetSearchBtn" class="btn btn-dark">View All Products</button>
        </div>
        <div id="recentlyViewedWrap" class="recently-viewed-section" style="display:none">
          <div class="section-header">
            <div>
              <p class="eyebrow">Your Browsing History</p>
              <h2>Recently Viewed</h2>
            </div>
          </div>
          <div class="product-grid" id="recentlyViewedGrid"></div>
        </div>
      </div>
    </section>

    <section class="section section--dark" id="contact">
${buildContactPanel()}
      <div class="container" style="margin-top:28px">
        <button class="btn btn-primary" type="button" id="openQuoteModalBtn">Request Bulk or Custom Quote &rarr;</button>
      </div>
    </section>
  </main>
${buildQuoteModal()}
${buildFooter()}
  <script src="products-data.js"></script>
  <script src="script.js"></script>
  <script src="products.js"></script>
</body>
</html>
`;
writeFile("products.html", productsHtml);

// --------------------------------------------------------------------------
// 3. STATIC SEO PRODUCT PAGES (/products/<slug>.html) + LEGACY FALLBACK
// --------------------------------------------------------------------------
function viewerBlock(product, base) {
  return `          <div class="viewer-card" id="viewerCard">
            <div class="viewer-header">
              <span class="badge-3d"><span class="badge-3d-dot" aria-hidden="true"></span><span id="viewerBadgeText">3D Interactive View</span></span>
              <span class="material-tag">Material: ${esc(product.material || "Aluminium")}</span>
            </div>
            <div class="canvas-wrapper" id="canvasWrapper">
              <canvas id="threeCanvas" aria-label="Interactive 3D extrusion preview of ${esc(product.name)}"></canvas>
              <div id="fallbackImageWrap" class="fallback-image-wrap">
                <img id="fallbackProductImg" src="${base}${product.image}" alt="${esc(product.alt)}" width="${product.imageWidth}" height="${product.imageHeight}">
              </div>
              <div class="viewer-overlay-tips" aria-hidden="true">
                <span>Drag to rotate</span>
                <span>Scroll to zoom</span>
              </div>
              <div class="viewer-toolbar">
                <button type="button" id="autoRotateBtn" class="viewer-tool-btn active" aria-pressed="true" title="Toggle Auto Rotation">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/></svg>
                  <span>Auto Rotate</span>
                </button>
                <button type="button" id="resetCameraBtn" class="viewer-tool-btn" title="Reset 3D view">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>
                  <span>Reset</span>
                </button>
                <button type="button" id="togglePhotoBtn" class="viewer-tool-btn" title="Switch between 3D view and product photo">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                  <span>Photo</span>
                </button>
              </div>
            </div>
            <div class="viewer-footer-note">
              <p id="viewerFooterText">Illustrative 3D profile preview &mdash; drag to rotate, scroll to zoom or switch to photo.</p>
            </div>
          </div>`;
}

for (const product of PRODUCTS_DATA) {
  const base = "../";
  const canonical = `${SITE_URL}/products/${product.slug}.html`;
  const related = getRelatedProducts(product.id, 4);
  const metaDesc = `${product.name} at Grand Hardware Kolkata. ${product.shortDesc} Enquire for availability, finishes and bulk pricing.`.slice(0, 160);
  const productSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: product.name,
        description: product.fullDesc,
        category: product.category,
        material: product.material || "Aluminium",
        image: `${SITE_URL}/${product.image}`,
        url: canonical,
        brand: { "@type": "Brand", name: "Grand Hardware" },
        offers: {
          "@type": "Offer",
          url: canonical,
          availability: "https://schema.org/InStock",
          seller: { "@type": "HardwareStore", name: "Grand Hardware", url: `${SITE_URL}/` }
        }
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Products", item: `${SITE_URL}/products.html` },
          { "@type": "ListItem", position: 3, name: product.name, item: canonical }
        ]
      }
    ]
  };

  const pageHtml = `<!doctype html>
<html lang="en">
${buildHead({
  title: `${product.name} | Grand Hardware Kolkata`,
  description: metaDesc,
  canonical,
  base,
  ogType: "product",
  ogImage: `${SITE_URL}/${product.image}`,
  schema: productSchema
})}
<body data-base="../" data-product-id="${product.id}">
${buildHeader("products", base)}
  <main id="main-content">
    <div class="breadcrumb-bar">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="${base}index.html">Home</a>
          <span class="sep" aria-hidden="true">/</span>
          <a href="${base}products.html">Products</a>
          <span class="sep" aria-hidden="true">/</span>
          <a href="${base}products.html?category=${encodeURIComponent(product.category)}">${esc(product.category)}</a>
          <span class="sep" aria-hidden="true">/</span>
          <span class="current">${esc(product.name)}</span>
        </nav>
      </div>
    </div>

    <section class="section" style="border-top:0;padding-top:44px">
      <div class="container detail-grid">
${viewerBlock(product, base)}
        <div>
          <a href="${base}products.html" class="back-link">&larr; Back to Products Catalog</a>
          <div><span class="detail-category-badge">${esc(product.category)}</span></div>
          <h1 class="detail-title">${esc(product.name)}</h1>
          <p class="detail-short-desc">${esc(product.shortDesc)}</p>
          <div class="spec-pills">
            <div><span class="pill-label">Material</span><span class="pill-value">${esc(product.material || "Aluminium")}</span></div>
            <div><span class="pill-label">Store</span><span class="pill-value">Grant Street, Kolkata</span></div>
            <div><span class="pill-label">Delivery</span><span class="pill-value">Pan-India Support</span></div>
          </div>
          <div class="detail-actions">
            <button type="button" class="btn btn-primary" id="detailQuoteBtn">Request a Quote</button>
            <a class="btn btn-whatsapp" id="detailWhatsappLink" href="https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(`Hello Grand Hardware, I am interested in ${product.name}. Please share availability and pricing details.`)}" target="_blank" rel="noopener">
              <img class="icon" src="${base}assets/icons/whatsapp.svg" width="18" height="18" alt="">WhatsApp Enquiry
            </a>
            <a class="btn btn-call" href="tel:${SITE_CONFIG.phoneRaw}">
              <img class="icon icon--invert" src="${base}assets/icons/phone.svg" width="18" height="18" alt="">Call Now
            </a>
          </div>
          <div class="guarantee-box">
            <p>&#10003; Retail &amp; bulk wholesale supply from Kolkata</p>
            <p>&#10003; Confirm current finish, thickness &amp; length availability directly</p>
            <p>&#10003; Authorised dealer of ALOM Extrusions Limited</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--alt">
      <div class="container detail-content-grid">
        <div>
          <div class="content-block">
            <p class="eyebrow">Product Overview</p>
            <h2>Description &amp; Applications</h2>
            <p style="color:var(--slate-700);font-size:16px">${esc(product.fullDesc)}</p>
          </div>
          <div class="content-block">
            <h3>Common Applications</h3>
            <ul class="feature-checklist">
${product.applications.map((a) => `              <li><span class="check-icon" aria-hidden="true">&#10003;</span><span>${esc(a)}</span></li>`).join("\n")}
            </ul>
          </div>
          <div class="content-block" style="margin-bottom:0">
            <h3>Key Features</h3>
            <ul class="feature-checklist">
${product.features.map((f) => `              <li><span class="check-icon" aria-hidden="true">&#10003;</span><span>${esc(f)}</span></li>`).join("\n")}
            </ul>
          </div>
        </div>
        <aside class="specs-card">
          <h3>Enquiry Details</h3>
          <div class="spec-row"><span class="spec-key">Category</span><span class="spec-val">${esc(product.category)}</span></div>
          <div class="spec-row"><span class="spec-key">Material</span><span class="spec-val">${esc(product.material || "Aluminium")}</span></div>
          <div class="spec-row"><span class="spec-key">Finishes</span><span class="spec-val">Confirm available mill, anodized or powder-coated options</span></div>
          <div class="spec-row"><span class="spec-key">Sizes &amp; Thickness</span><span class="spec-val">${esc(product.specs)}</span></div>
          <div class="spec-row"><span class="spec-key">Location</span><span class="spec-val">37 Grant Street, Kolkata 700013</span></div>
          <div class="specs-note">
            <p>Pricing and exact dimensions vary by alloy, finish and order quantity. Contact our desk for an accurate quote.</p>
            <button type="button" class="btn btn-dark btn-block" id="sideQuoteBtn">Contact Sales Desk</button>
          </div>
        </aside>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <p class="eyebrow">Explore More</p>
            <h2>Related Products</h2>
          </div>
          <a class="btn btn-outline" href="${base}products.html">All Products &rarr;</a>
        </div>
        <div class="product-grid">
${related.map((r) => buildProductCard(r, base)).join("\n")}
        </div>
      </div>
    </section>

    <section class="section section--dark" id="contact">
${buildContactPanel(base)}
    </section>
  </main>
${buildQuoteModal(base)}
${buildFooter(base)}
  <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js" defer></script>
  <script src="${base}products-data.js" defer></script>
  <script src="${base}script.js" defer></script>
  <script src="${base}product-detail.js" defer></script>
</body>
</html>
`;
  writeFile(`products/${product.slug}.html`, pageHtml);
}

// Legacy product-detail.html (noindex fallback so old ?id=... bookmarks still work seamlessly)
const defaultProd = PRODUCTS_DATA[0];
const legacyDetailHtml = `<!doctype html>
<html lang="en">
${buildHead({
  title: "Product Details | Grand Hardware Kolkata",
  description: "View aluminium sections, profiles and hardware fittings available at Grand Hardware, Kolkata.",
  canonical: `${SITE_URL}/products.html`,
  extraMeta: '  <meta name="robots" content="noindex,follow">\n'
})}
<body data-legacy-detail="true">
${buildHeader("products")}
  <main id="main-content">
    <div class="breadcrumb-bar">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="index.html">Home</a><span class="sep">/</span>
          <a href="products.html">Products</a><span class="sep">/</span>
          <span id="breadcrumbCategory">${esc(defaultProd.category)}</span><span class="sep">/</span>
          <span class="current" id="breadcrumbProductName">${esc(defaultProd.name)}</span>
        </nav>
      </div>
    </div>
    <section class="section" style="border-top:0;padding-top:44px">
      <div class="container detail-grid">
${viewerBlock(defaultProd, "")}
        <div>
          <a href="products.html" class="back-link">&larr; Back to Products Catalog</a>
          <div><span class="detail-category-badge" id="productCategoryBadge">${esc(defaultProd.category)}</span></div>
          <h1 class="detail-title" id="productTitle">${esc(defaultProd.name)}</h1>
          <p class="detail-short-desc" id="productShortDesc">${esc(defaultProd.shortDesc)}</p>
          <div class="spec-pills">
            <div><span class="pill-label">Material</span><span class="pill-value" id="specMaterial">Aluminium</span></div>
            <div><span class="pill-label">Store</span><span class="pill-value">Grant Street, Kolkata</span></div>
            <div><span class="pill-label">Delivery</span><span class="pill-value">Pan-India Support</span></div>
          </div>
          <div class="detail-actions">
            <button type="button" class="btn btn-primary" id="detailQuoteBtn">Request a Quote</button>
            <a class="btn btn-whatsapp" id="detailWhatsappLink" href="https://wa.me/${SITE_CONFIG.whatsappNumber}" target="_blank" rel="noopener">
              <img class="icon" src="assets/icons/whatsapp.svg" width="18" height="18" alt="">WhatsApp Enquiry
            </a>
            <a class="btn btn-call" href="tel:${SITE_CONFIG.phoneRaw}">
              <img class="icon icon--invert" src="assets/icons/phone.svg" width="18" height="18" alt="">Call Now
            </a>
          </div>
          <div class="guarantee-box">
            <p>&#10003; Retail &amp; bulk wholesale supply from Kolkata</p>
            <p>&#10003; Confirm current finish, thickness &amp; length availability directly</p>
          </div>
        </div>
      </div>
    </section>
    <section class="section section--alt">
      <div class="container detail-content-grid">
        <div>
          <div class="content-block"><p class="eyebrow">Product Overview</p><h2>Description &amp; Applications</h2><p id="productFullDesc">${esc(defaultProd.fullDesc)}</p></div>
          <div class="content-block"><h3>Common Applications</h3><ul class="feature-checklist" id="applicationsList"></ul></div>
          <div class="content-block"><h3>Key Features</h3><ul class="feature-checklist" id="featuresList"></ul></div>
        </div>
        <aside class="specs-card">
          <h3>Enquiry Details</h3>
          <div class="spec-row"><span class="spec-key">Category</span><span class="spec-val" id="sideCategory">${esc(defaultProd.category)}</span></div>
          <div class="spec-row"><span class="spec-key">Sizes &amp; Thickness</span><span class="spec-val" id="sideSpecs">${esc(defaultProd.specs)}</span></div>
          <div class="specs-note"><button type="button" class="btn btn-dark btn-block" id="sideQuoteBtn">Contact Sales Desk</button></div>
        </aside>
      </div>
    </section>
    <section class="section"><div class="container"><div class="section-header"><h2>Related Products</h2></div><div class="product-grid" id="relatedGrid"></div></div></section>
    <section class="section section--dark" id="contact">${buildContactPanel()}</section>
  </main>
${buildQuoteModal()}
${buildFooter()}
  <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js" defer></script>
  <script src="products-data.js" defer></script>
  <script src="script.js" defer></script>
  <script src="product-detail.js" defer></script>
</body>
</html>
`;
writeFile("product-detail.html", legacyDetailHtml);

// --------------------------------------------------------------------------
// 4. ABOUT.HTML
// --------------------------------------------------------------------------
const aboutHtml = `<!doctype html>
<html lang="en">
${buildHead({
  title: "About Grand Hardware | Aluminium Supplier in Kolkata Since 1990",
  description: "Learn about Grand Hardware at 37 Grant Street, Kolkata — an authorised ALOM Extrusions dealer supplying aluminium profiles, sections and hardware fittings since 1990.",
  canonical: `${SITE_URL}/about.html`,
  schema: {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "About", item: `${SITE_URL}/about.html` }
    ]
  }
})}
<body>
${buildHeader("about")}
  <main id="main-content">
    <section class="page-hero">
      <div class="container">
        <p class="eyebrow eyebrow--light">About Grand Hardware &middot; Kolkata</p>
        <h1>Practical material guidance, backed by a dependable range.</h1>
        <p>Serving homeowners, fabricators, contractors and commercial project teams from Grant Street, Kolkata since 1990.</p>
      </div>
    </section>

    <section class="section">
      <div class="container split-grid">
        <article class="card card--accent">
          <p class="eyebrow">What We Do</p>
          <h2>Aluminium and hardware made easier to source.</h2>
          <p>From sliding window and door profiles to channels, angles, square tubes and matching hardware fittings, Grand Hardware brings essential materials together in one established storefront.</p>
          <p>As an authorised dealer of <strong>ALOM Extrusions Limited</strong>, we assist both single-requirement retail buyers and bulk fabrication lists.</p>
          <ul class="feature-list">
            <li><span class="feature-check" aria-hidden="true">&#10003;</span><div><strong>Architectural Aluminium Sections</strong><span>Everyday and structural extrusions for doors, windows and partitions.</span></div></li>
            <li><span class="feature-check" aria-hidden="true">&#10003;</span><div><strong>Hardware &amp; Kitchen Fittings</strong><span>Rollers, handles, hinges, stays and modular storage accessories.</span></div></li>
            <li><span class="feature-check" aria-hidden="true">&#10003;</span><div><strong>Application &amp; Quantity Guidance</strong><span>Direct help from our Kolkata desk before you place an order.</span></div></li>
          </ul>
          <div class="hero-actions" style="margin-top:8px">
            <a class="btn btn-primary" href="products.html">Browse Products &rarr;</a>
            <a class="btn btn-outline" href="contact.html#inquiry">Contact Our Desk</a>
          </div>
        </article>
        <div style="display:grid;gap:20px">
          <figure class="media-frame media-frame--tall">
            <img src="assets/images/grand-hardware-shopfront-kolkata.webp" width="1200" height="900" alt="Grand Hardware shopfront at 37 Grant Street, Kolkata — Authorised ALOM Extrusions dealer" loading="lazy" decoding="async">
            <figcaption>37 Grant Street, Near Elite Cinema, Kolkata</figcaption>
          </figure>
          <figure class="media-frame media-frame--tall">
            <img src="assets/images/aluminium-extrusions-detail.webp" width="1400" height="934" alt="Stacked architectural aluminium extrusion profiles" loading="lazy" decoding="async">
            <figcaption>Precision Aluminium Extrusions</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section class="section section--alt">
      <div class="container stat-row">
        <div class="stat-tile"><strong>500+</strong><span>Products in range</span></div>
        <div class="stat-tile"><strong>Since 1990</strong><span>Serving Kolkata</span></div>
        <div class="stat-tile"><strong>Pan-India</strong><span>Delivery support</span></div>
      </div>
    </section>

    <section class="section section--dark">
${buildContactPanel()}
    </section>
  </main>
${buildFooter()}
  <script src="script.js"></script>
</body>
</html>
`;
writeFile("about.html", aboutHtml);

// --------------------------------------------------------------------------
// 5. REVIEWS.HTML — Zero Fake Reviews, Verified Google Reviews Link
// --------------------------------------------------------------------------
const reviewsHtml = `<!doctype html>
<html lang="en">
${buildHead({
  title: "Customer Reviews | Grand Hardware Kolkata on Google",
  description: "Read genuine customer reviews of Grand Hardware (37 Grant Street, Kolkata) directly on Google Maps. We do not display placeholder or fabricated reviews.",
  canonical: `${SITE_URL}/reviews.html`,
  schema: {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Reviews", item: `${SITE_URL}/reviews.html` }
    ]
  }
})}
<body>
${buildHeader("reviews")}
  <main id="main-content">
    <section class="page-hero">
      <div class="container">
        <p class="eyebrow eyebrow--light">Authentic Feedback</p>
        <h1>Real customer reviews on Google.</h1>
        <p>We removed all sample and placeholder testimonials from our website so visitors can verify genuine experiences directly on Google Maps.</p>
      </div>
    </section>

    <section class="section section--alt">
      <div class="container">
        <div class="google-review-card">
          <div>
            <span class="google-badge">
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
              Google Business Profile
            </span>
            <h3>Read or leave a verified review</h3>
            <p>Open Grand Hardware's listing on Google Maps to see real customer feedback, storefront photos and ratings posted independently on Google.</p>
            <div class="google-review-actions">
              <a class="btn btn-primary" href="${SITE_CONFIG.googleReviewsUrl}" target="_blank" rel="noopener">Open Google Listing &rarr;</a>
              <a class="btn btn-outline" href="contact.html#inquiry">Ask a Question</a>
            </div>
            <p class="review-note">Have you purchased from us at Grant Street? We sincerely appreciate honest reviews on Google.</p>
          </div>
          <div class="trust-pillars">
            <div class="trust-pillar">
              <strong>No Fake Ratings</strong>
              <span>Zero fabricated star scores, counts or fictional names appear on this site.</span>
            </div>
            <div class="trust-pillar">
              <strong>Direct Store Verification</strong>
              <span>Located at 37 Grant Street, Near Elite Cinema (Opp. Hotel Heera), Kolkata 700013.</span>
            </div>
            <div class="trust-pillar">
              <strong>Serving Since 1990</strong>
              <span>Over three decades assisting Kolkata homeowners and fabricators.</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--dark">
${buildContactPanel()}
    </section>
  </main>
${buildFooter()}
  <script src="script.js"></script>
</body>
</html>
`;
writeFile("reviews.html", reviewsHtml);

// --------------------------------------------------------------------------
// 6. CONTACT.HTML — Visible NAP, Map & Working Inquiry Form
// --------------------------------------------------------------------------
const contactHtml = `<!doctype html>
<html lang="en">
${buildHead({
  title: "Contact Grand Hardware | 37 Grant Street, Kolkata",
  description: "Contact Grand Hardware at 37 Grant Street, Dharmatala, Kolkata 700013 for aluminium profiles, sections and wholesale hardware enquiries. Call or WhatsApp +91 82405 22314.",
  canonical: `${SITE_URL}/contact.html`,
  schema: {
    "@context": "https://schema.org",
    "@graph": [
      localBusinessSchema,
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Contact", item: `${SITE_URL}/contact.html` }
        ]
      }
    ]
  }
})}
<body>
${buildHeader("contact")}
  <main id="main-content">
    <section class="page-hero">
      <div class="container">
        <p class="eyebrow eyebrow--light">Contact Grand Hardware</p>
        <h1>Visit our Kolkata store or send your requirement.</h1>
        <p>Share your size, quantity or product list via WhatsApp, phone or email and our Grant Street team will guide you.</p>
      </div>
    </section>

    <section class="section section--alt">
      <div class="container page-grid">
        <div class="card card--accent">
          <p class="eyebrow">Store Details</p>
          <h2>Grand Hardware, Kolkata</h2>
          <ul class="info-list">
            <li>
              <img class="icon" src="assets/icons/map-pin.svg" width="18" height="18" alt="">
              <div><strong>Address</strong><a href="${SITE_CONFIG.mapsSearchUrl}" target="_blank" rel="noopener">37 Grant Street, Near Elite Cinema (Opp. Hotel Heera), Dharmatala, Kolkata, West Bengal 700013</a></div>
            </li>
            <li>
              <img class="icon" src="assets/icons/phone.svg" width="18" height="18" alt="">
              <div><strong>Phone / WhatsApp</strong><a href="tel:${SITE_CONFIG.phoneRaw}">${SITE_CONFIG.phoneDisplay}</a></div>
            </li>
            <li>
              <img class="icon" src="assets/icons/gmail.svg" width="18" height="18" alt="">
              <div><strong>Email</strong><a href="mailto:${SITE_CONFIG.email}">${SITE_CONFIG.email}</a></div>
            </li>
            <li>
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              <div><strong>Store Hours</strong><span>Please call or WhatsApp to confirm current shop timings before visiting.</span></div>
            </li>
          </ul>
          <div class="hero-actions" style="margin:0 0 24px">
            <a class="btn btn-whatsapp" href="https://wa.me/${SITE_CONFIG.whatsappNumber}" target="_blank" rel="noopener">
              <img class="icon" src="assets/icons/whatsapp.svg" width="18" height="18" alt="">WhatsApp Us
            </a>
            <a class="btn btn-call" href="tel:${SITE_CONFIG.phoneRaw}">
              <img class="icon icon--invert" src="assets/icons/phone.svg" width="18" height="18" alt="">Call Store
            </a>
          </div>
          <iframe class="map-embed" title="Grand Hardware location at 37 Grant Street, Kolkata" src="https://www.google.com/maps?q=37%20Grant%20Street%2C%20Kolkata%2C%20West%20Bengal%20700013&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
          <p class="review-note">Map not loading? <a href="${SITE_CONFIG.mapsSearchUrl}" target="_blank" rel="noopener" style="color:var(--accent);font-weight:600">Open directions in Google Maps &rarr;</a></p>
        </div>
        <div style="margin-top:0">
          <div class="contact-form-wrap" id="inquiry" style="margin-top:0">
            <h3>Request a Quote</h3>
            <p>Tell us what aluminium profiles or hardware fittings you need and send directly via WhatsApp or email.</p>
            <form class="contact-form">
              <label>Your Name
                <input name="name" type="text" placeholder="e.g. Rajesh Mondal" autocomplete="name" required>
              </label>
              <label>Phone / WhatsApp
                <input name="phone" type="tel" placeholder="+91 98765 43210" autocomplete="tel" required>
              </label>
              <label class="full-width">Email (Optional)
                <input name="email" type="email" placeholder="you@example.com" autocomplete="email">
              </label>
              <label class="full-width">Interested In
                <select name="interest">
                  <option>Aluminium sections &amp; profiles</option>
                  <option>Door &amp; window profiles</option>
                  <option>Hardware fittings</option>
                  <option>Bulk / wholesale order</option>
                </select>
              </label>
              <label class="full-width">Your Message
                <textarea name="text" rows="5" placeholder="Size, quantity, finish or product type..." required></textarea>
              </label>
              <div class="contact-actions">
                <button class="btn btn-whatsapp" type="button" data-contact-action="whatsapp">
                  <img class="icon" src="assets/icons/whatsapp.svg" width="18" height="18" alt="">Send on WhatsApp
                </button>
                <button class="btn btn-outline" type="button" data-contact-action="email">
                  <img class="icon" src="assets/icons/gmail.svg" width="18" height="18" alt="">Send via Email
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  </main>
${buildFooter()}
  <script src="script.js"></script>
</body>
</html>
`;
writeFile("contact.html", contactHtml);

// --------------------------------------------------------------------------
// 7. 404.HTML — Branded Recovery Page
// --------------------------------------------------------------------------
const notFoundHtml = `<!doctype html>
<html lang="en">
${buildHead({
  title: "Page Not Found | Grand Hardware",
  description: "The page you are looking for could not be found. Browse Grand Hardware's aluminium catalog or contact our Kolkata store.",
  canonical: `${SITE_URL}/404.html`,
  extraMeta: '  <meta name="robots" content="noindex">\n'
})}
<body>
${buildHeader("")}
  <main id="main-content">
    <section class="section" style="padding:100px 0;border-top:0">
      <div class="container" style="text-align:center;max-width:600px">
        <p class="eyebrow" style="justify-content:center">Error 404</p>
        <h1 style="font-size:clamp(34px,5vw,52px);margin-bottom:14px">Page not found.</h1>
        <p style="color:var(--muted);margin:0 0 28px">That link may have moved during our website upgrade. Head back home or browse our full aluminium catalog below.</p>
        <div class="hero-actions" style="justify-content:center;margin-top:0">
          <a class="btn btn-primary" href="index.html">Back to Home</a>
          <a class="btn btn-outline" href="products.html">Browse Products</a>
        </div>
      </div>
    </section>
  </main>
${buildFooter()}
  <script src="script.js"></script>
</body>
</html>
`;
writeFile("404.html", notFoundHtml);

// --------------------------------------------------------------------------
// 8. ROBOTS.TXT & SITEMAP.XML
// --------------------------------------------------------------------------
writeFile(
  "robots.txt",
  `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`
);

const sitemapUrls = [
  { loc: `${SITE_URL}/`, priority: "1.0", changefreq: "weekly" },
  { loc: `${SITE_URL}/products.html`, priority: "0.9", changefreq: "weekly" },
  { loc: `${SITE_URL}/about.html`, priority: "0.7", changefreq: "monthly" },
  { loc: `${SITE_URL}/reviews.html`, priority: "0.7", changefreq: "monthly" },
  { loc: `${SITE_URL}/contact.html`, priority: "0.8", changefreq: "monthly" },
  ...PRODUCTS_DATA.map((p) => ({
    loc: `${SITE_URL}/products/${p.slug}.html`,
    priority: "0.8",
    changefreq: "monthly"
  }))
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${LASTMOD}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;
writeFile("sitemap.xml", sitemapXml);

console.log(`Generated ${sitemapUrls.length + 2} HTML/SEO files successfully.`);
