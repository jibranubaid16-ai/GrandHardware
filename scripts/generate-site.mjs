/**
 * Grand Hardware — Static Site Generator (zero dependencies)
 * Agency-grade editorial homepage (NO product category grid on homepage),
 * distinctive multi-layout Products page, 17 clean static SEO product pages,
 * official Google Reviews link (https://share.google/FyhdFIi80wvkYeMtG),
 * lightweight 3D mascot companion, GH favicon suite, robots.txt, and sitemap.xml.
 */

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { SITE_CONFIG, PRODUCTS_DATA, getRelatedProducts } = require("../products-data.js");

const SITE_URL = "https://grandhardware.in";
const LASTMOD = "2026-12-25";
const GA4_ID = "G-HH9H60R9M6";
const OG_IMAGE = `${SITE_URL}/assets/images/grand-hardware-og.jpg`;
const OG_IMAGE_ALT = "Grand Hardware — Aluminium profiles, architectural sections and hardware fittings in Kolkata";
const GOOGLE_REVIEWS_URL = SITE_CONFIG.googleReviewsUrl;

function trimMetaDesc(str = "", max = 155) {
  const clean = String(str).replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const sliced = clean.slice(0, max - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  return (lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced).replace(/[,;:\s]+$/, "") + ".";
}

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

function buildHead({ title, description, canonical, base = "", ogType = "website", ogImage = OG_IMAGE, ogImageWidth = 1200, ogImageHeight = 630, ogImageAlt = OG_IMAGE_ALT, schema = null, extraMeta = "" }) {
  const safeDesc = trimMetaDesc(description, 155);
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
  <meta name="description" content="${esc(safeDesc)}">
  <link rel="canonical" href="${esc(canonical)}">
${extraMeta}
  <!-- Open Graph -->
  <meta property="og:type" content="${ogType}">
  <meta property="og:site_name" content="Grand Hardware">
  <meta property="og:locale" content="en_IN">
  <meta property="og:url" content="${esc(canonical)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(safeDesc)}">
  <meta property="og:image" content="${esc(ogImage)}">
  <meta property="og:image:width" content="${ogImageWidth}">
  <meta property="og:image:height" content="${ogImageHeight}">
  <meta property="og:image:alt" content="${esc(ogImageAlt)}">

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(safeDesc)}">
  <meta name="twitter:image" content="${esc(ogImage)}">
  <meta name="twitter:image:alt" content="${esc(ogImageAlt)}">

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
        ${link("about", "about.html", "About Us")}
        ${link("products", "products.html", "Products")}
        ${link("reviews", "reviews.html", "Google Reviews")}
        ${link("contact", "contact.html", "Contact")}
        <a class="nav-cta" href="${base}contact.html#inquiry">Get a Quote</a>
      </nav>
    </div>
  </header>`;
}

function buildMascot(base = "", tipText = "Looking for a specific aluminium section or fitting? I can point you right to it.") {
  return `  <aside class="gh-mascot" id="ghMascot" aria-label="Grand Hardware guide">
    <div class="gh-mascot-panel" id="ghMascotPanel" hidden>
      <button class="gh-mascot-panel-close" id="ghMascotPanelClose" type="button" aria-label="Close guide panel">&times;</button>
      <h4>Grand Hardware Guide</h4>
      <p>${esc(tipText)}</p>
      <div class="gh-mascot-links">
        <a href="${base}products.html"><span>Browse Products</span><span aria-hidden="true">&rarr;</span></a>
        <a href="https://wa.me/${SITE_CONFIG.whatsappNumber}" target="_blank" rel="noopener"><span>WhatsApp Enquiry</span><span aria-hidden="true">&rarr;</span></a>
        <a href="${GOOGLE_REVIEWS_URL}" target="_blank" rel="noopener"><span>Google Reviews</span><span aria-hidden="true">&rarr;</span></a>
        <a href="${base}contact.html#inquiry"><span>Contact / Store</span><span aria-hidden="true">&rarr;</span></a>
      </div>
    </div>
    <div class="gh-mascot-wrap">
      <button class="gh-mascot-btn" id="ghMascotToggle" type="button" aria-expanded="false" aria-controls="ghMascotPanel" aria-label="Open Grand Hardware quick guide">
        <img src="${base}assets/images/gh-mascot.webp" width="165" height="222" alt="Grand Hardware 3D guide mascot holding an aluminium L-angle" loading="lazy" decoding="async">
      </button>
      <button class="gh-mascot-hide" id="ghMascotHide" type="button" aria-label="Hide guide mascot" title="Hide mascot">&times;</button>
    </div>
  </aside>`;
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
            <li><a href="${base}about.html">About Us</a></li>
            <li><a href="${base}products.html">Products Catalog</a></li>
            <li><a href="${base}kolkata-aluminium-guide.html">Aluminium Buying Guide</a></li>
            <li><a href="${GOOGLE_REVIEWS_URL}" target="_blank" rel="noopener noreferrer">Google Reviews</a></li>
            <li><a href="${base}contact.html">Contact &amp; Enquiry</a></li>
          </ul>
        </div>
        <div>
          <h3>Product Range</h3>
          <ul class="footer-links">
            <li><a href="${base}products.html?category=Aluminium%20Sections">Aluminium Sections</a></li>
            <li><a href="${base}products.html?category=Door%20%26%20Window%20Profiles">Door &amp; Window Profiles</a></li>
            <li><a href="${base}products.html?category=Hardware%20Fittings">Hardware Fittings</a></li>
            <li><a href="${base}contact.html#inquiry">Bulk &amp; Wholesale Orders</a></li>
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

function buildQuoteListDrawer(base = "") {
  return `  <button type="button" id="quoteListPill" class="quote-list-pill" hidden aria-label="Open quote enquiry list">
    <span>Quote List</span>
    <span class="quote-list-badge" id="quoteListCount">0</span>
  </button>
  <div id="quoteListModal" class="modal-overlay" aria-hidden="true">
    <div class="modal-container" role="dialog" aria-modal="true" aria-labelledby="quoteListTitle">
      <button class="modal-close" id="closeQuoteListBtn" type="button" aria-label="Close quote list">&times;</button>
      <div class="modal-header">
        <p class="eyebrow">Multi-Item Enquiry</p>
        <h3 id="quoteListTitle">Your Quote List</h3>
        <p>Add optional lengths or quantities for each selected item, then send one consolidated enquiry on WhatsApp or email.</p>
      </div>
      <ul class="quote-drawer-items" id="quoteListItems"></ul>
      <form class="contact-form modal-form" id="quoteListForm">
        <label>Your Name
          <input name="name" type="text" placeholder="e.g. Rajesh Mondal" autocomplete="name" required>
        </label>
        <label>Phone / WhatsApp
          <input name="phone" type="tel" placeholder="+91 98765 43210" autocomplete="tel" required>
        </label>
        <label class="full-width">Notes (Finish / Delivery Location)
          <input name="notes" type="text" placeholder="Optional finish, thickness or delivery city...">
        </label>
        <div class="contact-actions">
          <button class="btn btn-whatsapp" type="button" data-list-submit="whatsapp">
            <img class="icon" src="${base}assets/icons/whatsapp.svg" width="18" height="18" alt="">Send List on WhatsApp
          </button>
          <button class="btn btn-outline" type="button" data-list-submit="email">
            <img class="icon" src="${base}assets/icons/gmail.svg" width="18" height="18" alt="">Send via Email
          </button>
          <button class="btn btn-outline btn-sm" type="button" id="clearQuoteListBtn">Clear List</button>
        </div>
      </form>
    </div>
  </div>`;
}

const BUYER_FAQS = [
  {
    q: "Where is Grand Hardware located in Kolkata?",
    a: "Grand Hardware is located at 37 Grant Street, Near Elite Cinema (Opp. Hotel Heera), Dharmatala, Kolkata, West Bengal 700013 — right next to the Chandni Chowk hardware market."
  },
  {
    q: "Do you supply aluminium profiles for both single home projects and bulk wholesale orders?",
    a: "Yes. We assist homeowners, fabricators, architects and commercial contractors with single profile requirements as well as bulk wholesale project lists."
  },
  {
    q: "Is Grand Hardware an authorised dealer of ALOM Extrusions?",
    a: "Yes. Grand Hardware is an authorised dealer of ALOM Extrusions Limited at 37 Grant Street, Kolkata, supplying architectural aluminium sections, tracks, channels and matching hardware fittings."
  },
  {
    q: "How can I check current aluminium profile prices, sizes or finishes?",
    a: "Use the Request a Quote or Add to Quote List button to send your list directly via WhatsApp (+91 82405 22314) or email (grandhardware37@gmail.com). Our desk confirms live stock, finishes and pricing."
  },
  {
    q: "Do you support delivery outside Kolkata?",
    a: "Yes. We provide dispatch and delivery support across Kolkata, West Bengal and Pan-India for eligible orders. Share your city and quantity when requesting a quote."
  }
];

function buildFaqSchema() {
  return {
    "@type": "FAQPage",
    mainEntity: BUYER_FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a }
    }))
  };
}

function buildFaqSection(eyebrow = "Frequently Asked Questions", heading = "Questions buyers ask our Kolkata desk") {
  return `    <section class="section section--alt" id="faq">
      <div class="container">
        <div class="section-header">
          <div>
            <p class="eyebrow">${esc(eyebrow)}</p>
            <h2>${esc(heading)}</h2>
          </div>
        </div>
        <div class="faq-list">
${BUYER_FAQS.map(
  (f) => `          <details class="faq-item">
            <summary>${esc(f.q)}</summary>
            <p>${esc(f.a)}</p>
          </details>`
).join("\n")}
        </div>
      </div>
    </section>`;
}

function buildSpecRowCard(product, idx, base = "") {
  const href = `${base}products/${product.slug}.html`;
  const num = String(idx + 1).padStart(2, "0");
  return `          <article class="spec-item-card">
            <a class="spec-item-media" href="${href}" tabindex="-1" aria-hidden="true">
              <img src="${base}${product.image}" alt="${esc(product.alt)}" width="${product.imageWidth}" height="${product.imageHeight}" loading="lazy" decoding="async">
            </a>
            <div class="spec-item-body">
              <div class="spec-item-meta">
                <span class="spec-index">${num}</span>
                <span class="card-category">${esc(product.category)}</span>
              </div>
              <h3><a href="${href}">${esc(product.name)}</a></h3>
              <p>${esc(product.shortDesc)}</p>
              <div class="spec-item-actions">
                <a href="${href}" class="spec-item-link">Details &amp; 3D <span aria-hidden="true">&rarr;</span></a>
                <button type="button" class="btn-quote-add" data-add-quote="${product.id}" data-quote-name="${esc(product.name)}" aria-pressed="false">+ Add to Quote List</button>
              </div>
            </div>
          </article>`;
}

function renderGoldStars(rating = 5) {
  const starPath = "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z";
  let out = `<div class="review-stars" role="img" aria-label="${rating} out of 5 stars">`;
  for (let i = 1; i <= 5; i++) {
    const cls = i <= rating ? "review-star review-star--filled" : "review-star review-star--empty";
    out += `<svg class="${cls}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${starPath}"/></svg>`;
  }
  return out + "</div>";
}

function buildGoogleReviewsCard(headingText = "Read Our Google Reviews", base = "") {
  const googleLogo = `<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>`;

  // Genuine customer reviews provided directly from Grand Hardware's Google Reviews screenshots (verbatim).
  const realReviews = [
    {
      name: "JIBRAN",
      initials: "J",
      meta: "5 reviews · 3 photos · 3 months ago",
      stars: 5,
      lang: "en",
      text: "Good quality products and helpful service. Grand Hardware has a good range of aluminium and hardware products. Staff was helpful and the overall experience was good. Recommended for hardware and aluminium work in Kolkata."
    },
    {
      name: "Pintu Kumar",
      initials: "PK",
      meta: "1 review · 3 months ago",
      stars: 5,
      lang: "en-IN",
      text: "Grand Hardware par products ki variety kaafi achhi hai aur quality bhi satisfactory hai. Staff helpful aur service friendly hai. Aluminium aur hardware items ke liye achhi range mil jaati hai. Overall shopping experience achha raha. Recommended!"
    },
    {
      name: "Arshad Hussain",
      initials: "AH",
      meta: "Local Guide · 71 reviews · 228 photos · 3 months ago",
      stars: 5,
      lang: "hi",
      text: "बहुत अच्छी एल्युमिनियम फैक्ट्री है। यहाँ एल्युमिनियम के तरह-तरह के प्रोडक्ट बनाए जाते हैं। सभी प्रोडक्ट की क़ालिटी बहुत अच्छी है और काम भी बेहतरीन है। स्टाफ का व्यवहार अच्छा है। एल्युमिनियम से जुड़े काम के लिए यह एक अच्छी जगह है।"
    },
    {
      name: "Abuzar Ahmed Siddiqi",
      initials: "AA",
      meta: "2 reviews · 3 months ago",
      stars: 5,
      lang: "en",
      text: "Best hardware store in Chandni with friendly employess"
    }
  ];

  const cards = realReviews
    .map(
      (r) => `          <article class="review-card">
            <div class="review-card-top">
              ${renderGoldStars(r.stars)}
              ${googleLogo}
            </div>
            <p class="review-text" lang="${r.lang}">&ldquo;${esc(r.text)}&rdquo;</p>
            <div class="review-author">
              <span class="review-avatar" aria-hidden="true">${esc(r.initials)}</span>
              <div class="review-author-info">
                <span class="review-author-name">${esc(r.name)}</span>
                <span class="review-date">${esc(r.meta)}</span>
              </div>
            </div>
          </article>`
    )
    .join("\n");

  return `        <div class="reviews-section-head">
          <div>
            <span class="reviews-google-chip">${googleLogo} Google Reviews</span>
            <h2>${esc(headingText)}</h2>
            <p>Genuine feedback shared by customers on Grand Hardware&rsquo;s official Google listing.</p>
          </div>
          <a class="btn btn-primary" href="${GOOGLE_REVIEWS_URL}" target="_blank" rel="noopener">View Google Reviews &rarr;</a>
        </div>
        <div class="reviews-card-grid">
${cards}
        </div>
        <div class="reviews-footer-bar">
          <p>Read more reviews, view photos or share your own experience on Google.</p>
          <div class="reviews-footer-actions">
            <a class="btn btn-dark btn-sm" href="${GOOGLE_REVIEWS_URL}" target="_blank" rel="noopener">View All on Google &rarr;</a>
            <a class="btn btn-outline btn-sm" href="${base}contact.html#inquiry">Enquire With Us</a>
          </div>
        </div>`;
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
  geo: {
    "@type": "GeoCoordinates",
    latitude: 22.5651,
    longitude: 88.3533
  },
  areaServed: [
    { "@type": "City", name: "Kolkata" },
    { "@type": "State", name: "West Bengal" },
    { "@type": "Country", name: "India" }
  ],
  hasMap: SITE_CONFIG.mapsSearchUrl,
  sameAs: [GOOGLE_REVIEWS_URL]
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
// 1. INDEX.HTML — Focused Brand & Editorial Homepage (NO Category Grid!)
// --------------------------------------------------------------------------
const indexHtml = `<!doctype html>
<html lang="en">
${buildHead({
  title: "Grand Hardware | Aluminium Supplier in Kolkata",
  description: "Trusted supplier of aluminium profiles, sections, sliding tracks and hardware fittings in Kolkata since 1990. Authorised ALOM dealer on Grant Street.",
  canonical: `${SITE_URL}/`,
  schema: { "@context": "https://schema.org", "@graph": [localBusinessSchema, websiteSchema] }
})}
<body>
  <div class="gh-intro" id="ghIntro" role="dialog" aria-label="Welcome to Grand Hardware">
    <div class="gh-intro-inner">
      <div class="gh-intro-mark">
        <img src="favicon.svg" width="62" height="62" alt="Grand Hardware GH monogram">
      </div>
      <p class="gh-intro-eyebrow">House of Aluminium &middot; Kolkata</p>
      <p class="gh-intro-title">Grand <span>Hardware</span></p>
      <p class="gh-intro-sub">Architectural Aluminium Profiles &amp; Hardware Fittings Since 1990</p>
      <div class="gh-intro-bar" aria-hidden="true"><span></span></div>
      <p class="gh-intro-loading-label">Loading experience&hellip;</p>
      <div class="gh-intro-actions">
        <button class="gh-intro-skip" id="ghIntroSkip" type="button">Enter Website &rarr;</button>
      </div>
    </div>
  </div>
${buildHeader("home")}
  <main id="main-content">
    <section class="hero">
      <div class="hero-glow" aria-hidden="true"></div>
      <div class="container hero-grid">
        <div>
          <span class="hero-badge"><span class="hero-badge-dot" aria-hidden="true"></span>Serving Kolkata Since 1990 &middot; ALOM Authorised Dealer</span>
          <h1>Precision <span>Aluminium</span> for Modern Architecture &amp; Hardware.</h1>
          <p class="hero-lead">Grand Hardware supplies architectural aluminium sections, window and door profiles, channels and dependable fittings to homeowners, fabricators and commercial project teams across Kolkata and India.</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="products.html">Explore Products &rarr;</a>
            <a class="btn btn-outline-light" href="#inquiry">Send Enquiry</a>
          </div>
          <a class="hero-location" href="${SITE_CONFIG.mapsSearchUrl}" target="_blank" rel="noopener">
            <img class="icon icon--sm icon--invert" src="assets/icons/map-pin.svg" width="15" height="15" alt="">
            <span>37 Grant Street, Near Elite Cinema (Opp. Hotel Heera), Kolkata 700013</span>
          </a>
        </div>
        <div class="hero-editorial">
          <figure class="hero-facade">
            <img src="assets/images/editorial-architectural-facade.webp" width="1344" height="756" alt="Modern architectural building facade with dark anodized aluminium sliding glass windows" fetchpriority="high" decoding="async">
            <figcaption>Architectural Aluminium Systems &amp; Modern Glazing</figcaption>
          </figure>
          <div class="hero-inset-row">
            <figure class="hero-inset-card">
              <img src="assets/images/grand-hardware-shopfront-kolkata.webp" width="1200" height="900" alt="Grand Hardware storefront on Grant Street Kolkata — Authorised Dealer of ALOM Extrusions" decoding="async">
              <figcaption>Our Grant Street Store</figcaption>
            </figure>
            <figure class="hero-inset-card">
              <img src="assets/images/products/aluminium-track-profiles.webp" width="900" height="676" alt="Precision extruded silver anodized aluminium sliding tracks" decoding="async">
              <figcaption>Extruded Profiles</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>

    <section class="trust-strip" aria-label="Business highlights">
      <div class="container trust-grid">
        <div class="trust-item">
          <span class="trust-item-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="m9 16 2 2 4-4"/></svg>
          </span>
          <div><strong>Since 1990</strong><span>Over three decades serving Kolkata</span></div>
        </div>
        <div class="trust-item">
          <span class="trust-item-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
          </span>
          <div><strong>500+ Products</strong><span>Aluminium profiles &amp; hardware range</span></div>
        </div>
        <div class="trust-item">
          <span class="trust-item-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
          </span>
          <div><strong>ALOM Authorised</strong><span>Genuine architectural extrusions</span></div>
        </div>
        <div class="trust-item">
          <span class="trust-item-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>
          </span>
          <div><strong>Pan-India Dispatch</strong><span>Retail &amp; bulk wholesale supply</span></div>
        </div>
      </div>
    </section>

    <section class="section" id="about-intro">
      <div class="container split-grid">
        <div>
          <p class="eyebrow">House of Aluminium &middot; Kolkata</p>
          <h2 style="font-size:clamp(30px,3.8vw,44px)">An established trade counter built on practical advice.</h2>
          <p style="margin:18px 0 0;color:var(--muted);font-size:16px">Located at 37 Grant Street in Dharmatala, Grand Hardware bridges architectural quality and straightforward service. Whether you are replacing one window track or sourcing aluminium for an entire commercial floor, our team helps you pick profiles and fittings that actually work together.</p>
          <ul class="feature-list">
            <li>
              <span class="feature-check" aria-hidden="true">&#10003;</span>
              <div><strong>Authorised ALOM Extrusions Dealer</strong><span>Direct supply of dependable aluminium sections backed by a long-standing Kolkata storefront.</span></div>
            </li>
            <li>
              <span class="feature-check" aria-hidden="true">&#10003;</span>
              <div><strong>Single Lengths to Bulk Lists</strong><span>Flexible ordering for homeowners, contractors, interior designers and fabrication workshops.</span></div>
            </li>
          </ul>
          <div class="hero-actions" style="margin-top:0">
            <a class="btn btn-dark" href="about.html">About Grand Hardware &rarr;</a>
            <a class="btn btn-outline" href="products.html">View Full Catalog</a>
          </div>
        </div>
        <div class="story-photos">
          <figure class="story-photo-main">
            <img src="assets/images/grand-hardware-aluminium-stock.webp" width="1000" height="750" alt="Floor-to-ceiling stacked architectural aluminium sections inside Grand Hardware Kolkata" loading="lazy" decoding="async">
            <figcaption>In-Stock Sections &middot; Grant Street, Kolkata</figcaption>
          </figure>
          <figure class="story-photo-strip">
            <img src="assets/images/products/aluminium-stock-bundles.webp" width="800" height="320" alt="Grand Hardware and ALOM wrapped aluminium profile bundles ready for supply" loading="lazy" decoding="async">
            <figcaption>Grand Hardware &amp; ALOM Extrusion Bundles</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section class="section section--dark" id="showcase">
      <div class="container">
        <div class="section-header" style="margin-bottom:0">
          <div>
            <p class="eyebrow eyebrow--light">Visual Showcase</p>
            <h2>Architectural systems &amp; precision hardware.</h2>
            <p>Clean sightlines, durable anodized finishes and matched components built for everyday performance.</p>
          </div>
          <a class="btn btn-primary" href="products.html">Open Products Page &rarr;</a>
        </div>
        <div class="mosaic-grid">
          <figure class="mosaic-main">
            <img src="assets/images/aluminium-extrusions-detail.webp" width="1400" height="934" alt="Close-up of stacked brushed silver architectural aluminium extrusion cross-sections" loading="lazy" decoding="async">
            <figcaption>
              <strong>Architectural Aluminium Extrusions</strong>
              <span>Top, bottom, runner, interlock, angles, channels and EURO groove profiles</span>
            </figcaption>
          </figure>
          <div class="mosaic-side">
            <figure class="mosaic-sub">
              <img src="assets/images/products/euro-casement-window.webp" width="900" height="676" alt="Dark graphite anodized aluminium casement window overlooking courtyard" loading="lazy" decoding="async">
              <figcaption>
                <strong>Window &amp; Door Systems</strong>
                <span>Slim framing &amp; smooth sealing</span>
              </figcaption>
            </figure>
            <figure class="mosaic-sub">
              <img src="assets/images/products/aluminium-hardware-fittings.webp" width="900" height="676" alt="Modern aluminium door handles, hinges, rollers and friction stays" loading="lazy" decoding="async">
              <figcaption>
                <strong>Matched Hardware Fittings</strong>
                <span>Handles, hinges, stays &amp; rollers</span>
              </figcaption>
            </figure>
          </div>
        </div>
        <div class="editorial-pillars">
          <div>
            <span class="pillar-num">01</span>
            <h3>Extrusions &amp; Sections</h3>
            <p>Dependable profiles for sliding windows, commercial glass partitions, frames, mullions and structural fabrication.</p>
          </div>
          <div>
            <span class="pillar-num">02</span>
            <h3>Wholesale &amp; Retail Ready</h3>
            <p>Consistent sourcing for single-room home upgrades as well as multi-floor contractor material lists across India.</p>
          </div>
          <div>
            <span class="pillar-num">03</span>
            <h3>Guided Selection</h3>
            <p>Share your measurements on WhatsApp or visit our Grant Street counter for finish, size and fitting compatibility advice.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--alt">
      <div class="container split-grid">
        <figure class="media-frame">
          <video muted loop playsinline preload="none" poster="assets/video/aluminium-installation-poster.webp" data-lazy-src="assets/video/aluminium-installation.mp4" aria-label="Aluminium processing and installation work">
          </video>
          <figcaption>Fabrication &amp; Installation &middot; Materials in Action</figcaption>
        </figure>
        <div>
          <p class="eyebrow">Built for Fabrication</p>
          <h2 style="font-size:clamp(28px,3.4vw,40px)">Profiles, glass framing and hardware from one counter.</h2>
          <p style="margin:16px 0 24px;color:var(--muted);font-size:16px">Avoid mismatched rollers or wasted trips. Explore our separate Products page for all 17 listed aluminium profiles and fittings with interactive 3D previews, or send your cutting list straight to our Kolkata desk.</p>
          <div class="hero-actions" style="margin-top:0">
            <a class="btn btn-dark" href="products.html">Browse Products Catalog &rarr;</a>
            <a class="btn btn-outline" href="contact.html">Store Directions</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section" id="reviews">
      <div class="container">
${buildGoogleReviewsCard("Read Our Google Reviews")}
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
${buildMascot("", "Hi! I'm your Grand Hardware guide. Head to Products to inspect all 17 items in 3D, or message our Kolkata desk on WhatsApp.")}
  <script src="script.js"></script>
</body>
</html>
`;
writeFile("index.html", indexHtml);

// --------------------------------------------------------------------------
// 2. PRODUCTS.HTML — Distinctive Multi-Layout Editorial Catalog (All 17 Items)
// --------------------------------------------------------------------------
const sectionsList = PRODUCTS_DATA.filter((p) => p.category === "Aluminium Sections");
const doorsList = PRODUCTS_DATA.filter((p) => p.category === "Door & Window Profiles");
const hardwareList = PRODUCTS_DATA.filter((p) => p.category === "Hardware Fittings");

const catalogSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      name: "Grand Hardware Aluminium Sections & Profiles Catalog",
      url: `${SITE_URL}/products.html`,
      description: "Complete catalog of aluminium sections, door and window profiles, sliding tracks and hardware fittings in Kolkata.",
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: PRODUCTS_DATA.length,
        itemListElement: PRODUCTS_DATA.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: p.name,
          url: `${SITE_URL}/products/${p.slug}.html`,
          image: `${SITE_URL}/${p.image}`
        }))
      }
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Products", item: `${SITE_URL}/products.html` }
      ]
    },
    buildFaqSchema()
  ]
};

const productsHtml = `<!doctype html>
<html lang="en">
${buildHead({
  title: "Aluminium Profiles & Hardware Catalog | Grand Hardware",
  description: "Browse 17 aluminium sections, sliding tracks, EURO profiles, angles, tubes, door systems and hardware fittings stocked in Kolkata. Request bulk quotes.",
  canonical: `${SITE_URL}/products.html`,
  schema: catalogSchema
})}
<body>
${buildHeader("products")}
  <main id="main-content">
    <section class="page-hero">
      <div class="container">
        <p class="eyebrow eyebrow--light">Complete Online Catalog &middot; ${PRODUCTS_DATA.length} Listed Items</p>
        <h1>Aluminium Sections, Profiles &amp; Hardware</h1>
        <p>Search by profile name or application, or explore our three core architectural divisions below. Every product opens a dedicated specification and 3D preview page.</p>
        <div class="catalog-controls">
          <div class="search-box">
            <svg class="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input type="search" id="searchInput" placeholder="Search e.g. Top, Runner, Angle, EURO, Handles..." aria-label="Search aluminium products">
            <button type="button" id="clearSearchBtn" class="clear-search-btn" aria-label="Clear search" style="display:none">&times;</button>
          </div>
          <div class="filter-tabs" role="tablist" aria-label="Filter products by category">
            <button type="button" class="filter-tab active" data-category="all" role="tab" aria-selected="true">All (${PRODUCTS_DATA.length})</button>
            <button type="button" class="filter-tab" data-category="Aluminium Sections" role="tab" aria-selected="false">Aluminium Sections (${sectionsList.length})</button>
            <button type="button" class="filter-tab" data-category="Door & Window Profiles" role="tab" aria-selected="false">Door &amp; Window (${doorsList.length})</button>
            <button type="button" class="filter-tab" data-category="Hardware Fittings" role="tab" aria-selected="false">Hardware Fittings (${hardwareList.length})</button>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--alt" id="catalogShowcase">
      <div class="container">
        <div class="category-bento">
          <a class="bento-feature" href="products.html?category=Aluminium%20Sections" data-jump-category="Aluminium Sections">
            <img src="assets/images/products/aluminium-angles-tubes.webp" width="900" height="676" alt="Extruded aluminium square tubes, angles and channels">
            <div class="bento-content">
              <span class="bento-kicker">Division 01 &middot; ${sectionsList.length} Products</span>
              <h2>Aluminium Sections &amp; Extrusions</h2>
              <p>Sliding tracks, top &amp; bottom rails, runners, interlocks, T-clips, angles, square tubes, partition mullions, U-channels and EURO profiles.</p>
              <span class="bento-cta">Explore Sections &rarr;</span>
            </div>
          </a>
          <div class="bento-stack">
            <a class="bento-tile" href="products.html?category=Door%20%26%20Window%20Profiles" data-jump-category="Door & Window Profiles">
              <img src="assets/images/products/euro-casement-window.webp" width="900" height="676" alt="Modern dark charcoal aluminium casement window">
              <div class="bento-content">
                <span class="bento-kicker">Division 02 &middot; ${doorsList.length} Systems</span>
                <h3>Door &amp; Window Profiles</h3>
                <p>Complete window, swing door and multi-track sliding systems.</p>
                <span class="bento-cta">View Systems &rarr;</span>
              </div>
            </a>
            <a class="bento-tile" href="products.html?category=Hardware%20Fittings" data-jump-category="Hardware Fittings">
              <img src="assets/images/products/aluminium-hardware-fittings.webp" width="900" height="676" alt="Architectural door handles, hinges, rollers and stays">
              <div class="bento-content">
                <span class="bento-kicker">Division 03 &middot; ${hardwareList.length} Ranges</span>
                <h3>Hardware &amp; Kitchen Fittings</h3>
                <p>Handles, hinges, sliding rollers, stays and aluminium shutter profiles.</p>
                <span class="bento-cta">Explore Fittings &rarr;</span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>

    <section class="section" id="catalogBody">
      <div class="container">
        <div id="groupedCatalog">
          <div class="catalog-group">
            <div class="catalog-group-head">
              <h2>Aluminium Sections &amp; Extrusions</h2>
              <span>${sectionsList.length} Profiles</span>
            </div>
            <div class="spec-row-grid">
${sectionsList.map((p, idx) => buildSpecRowCard(p, idx)).join("\n")}
            </div>
          </div>

          <div class="catalog-group">
            <div class="catalog-group-head">
              <h2>Door &amp; Window Profile Systems</h2>
              <span>${doorsList.length} Systems</span>
            </div>
            <div class="showcase-trio">
${doorsList
  .map(
    (p) => `              <div class="showcase-card-wrap">
                <a class="showcase-card" href="products/${p.slug}.html">
                  <img src="${p.image}" alt="${esc(p.alt)}" width="${p.imageWidth}" height="${p.imageHeight}" loading="lazy" decoding="async">
                  <div class="showcase-card-body">
                    <span class="bento-kicker">${esc(p.category)}</span>
                    <h3>${esc(p.name)}</h3>
                    <p>${esc(p.shortDesc)}</p>
                    <span class="bento-cta">Inspect System &rarr;</span>
                  </div>
                </a>
                <button type="button" class="btn-quote-add" style="align-self:flex-start" data-add-quote="${p.id}" data-quote-name="${esc(p.name)}" aria-pressed="false">+ Add to Quote List</button>
              </div>`
  )
  .join("\n")}
            </div>
          </div>

          <div class="catalog-group">
            <div class="catalog-group-head">
              <h2>Hardware &amp; Kitchen Fittings</h2>
              <span>${hardwareList.length} Ranges</span>
            </div>
            <div class="hardware-duo">
${hardwareList
  .map(
    (p) => `              <div class="hardware-panel-wrap">
                <a class="hardware-panel" href="products/${p.slug}.html">
                  <img src="${p.image}" alt="${esc(p.alt)}" width="${p.imageWidth}" height="${p.imageHeight}" loading="lazy" decoding="async">
                  <div class="hardware-panel-body">
                    <span class="bento-kicker">${esc(p.category)}</span>
                    <h3>${esc(p.name)}</h3>
                    <p>${esc(p.shortDesc)}</p>
                    <span class="bento-cta">Explore Details &rarr;</span>
                  </div>
                </a>
                <button type="button" class="btn-quote-add" style="align-self:flex-start" data-add-quote="${p.id}" data-quote-name="${esc(p.name)}" aria-pressed="false">+ Add to Quote List</button>
              </div>`
  )
  .join("\n")}
            </div>
          </div>
          <div class="guide-crosslink">
            <p><strong>Need help choosing?</strong> Compare sliding window sections, finishes and tips for buying aluminium in Grant Street &amp; Chandni Chowk.</p>
            <a href="kolkata-aluminium-guide.html">Read Kolkata Buying Guide &rarr;</a>
          </div>
        </div>

        <div id="filteredResultsWrap" style="display:none">
          <div class="catalog-group-head">
            <h2 id="filteredTitle">Filtered Results</h2>
            <span id="filteredCount">Showing 0 products</span>
          </div>
          <div class="spec-row-grid" id="filteredGrid"></div>
        </div>

        <div id="emptyState" class="empty-state" style="display:none">
          <h3>No matching products found</h3>
          <p>Try searching for "Top", "Runner", "Angle", "EURO", "Handles" or reset filters to browse all ${PRODUCTS_DATA.length} listed items.</p>
          <button type="button" id="resetSearchBtn" class="btn btn-dark">Show All Products</button>
        </div>

        <div id="recentlyViewedWrap" class="recently-viewed-section" style="display:none">
          <div class="catalog-group-head">
            <h2>Recently Viewed</h2>
            <span>Saved locally on this device</span>
          </div>
          <div class="spec-row-grid" id="recentlyViewedGrid"></div>
        </div>
      </div>
    </section>

${buildFaqSection("Catalog FAQ", "Ordering aluminium & hardware in Kolkata")}
    <section class="section section--dark" id="contact">
${buildContactPanel()}
      <div class="container" style="margin-top:28px">
        <button class="btn btn-primary" type="button" id="openQuoteModalBtn">Request Bulk or Custom Quote &rarr;</button>
      </div>
    </section>
  </main>
${buildQuoteModal()}
${buildQuoteListDrawer()}
${buildFooter()}
${buildMascot("", "Use the search bar or category divisions above to filter profiles. Click any item for an interactive 3D preview!")}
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
  const productTitle = product.id === "door-window-profiles"
    ? "Door & Window Aluminium Profiles | Grand Hardware"
    : `${product.name} | Grand Hardware Kolkata`;
  const metaDesc = trimMetaDesc(
    `${product.name} in Kolkata at Grand Hardware. ${product.shortDesc} Enquire for availability & bulk quotes.`,
    155
  );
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
  title: productTitle,
  description: metaDesc,
  canonical,
  base,
  ogType: "product",
  ogImage: `${SITE_URL}/${product.image}`,
  ogImageWidth: product.imageWidth,
  ogImageHeight: product.imageHeight,
  ogImageAlt: product.alt,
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
            <button type="button" class="btn btn-outline" id="detailAddQuoteBtn" style="grid-column:1/-1" data-add-quote="${product.id}" data-quote-name="${esc(product.name)}" aria-pressed="false">+ Add to Quote List</button>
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
          <div class="guide-crosslink">
            <p>Comparing tracks, angles, or finishes for a Kolkata project?</p>
            <a href="${base}kolkata-aluminium-guide.html">Read the Aluminium Selection Guide &rarr;</a>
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
${buildQuoteListDrawer(base)}
${buildFooter(base)}
${buildMascot(base, `Viewing ${product.name}. Rotate the 3D preview, switch to Photo mode, or send a WhatsApp enquiry directly.`)}
  <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js" defer></script>
  <script src="${base}products-data.js" defer></script>
  <script src="${base}script.js" defer></script>
  <script src="${base}product-detail.js" defer></script>
</body>
</html>
`;
  writeFile(`products/${product.slug}.html`, pageHtml);
}

// Legacy product-detail.html fallback (keeps old ?id=... links working)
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
            <button type="button" class="btn btn-outline" id="detailAddQuoteBtn" style="grid-column:1/-1" data-add-quote="${defaultProd.id}" data-quote-name="${esc(defaultProd.name)}" aria-pressed="false">+ Add to Quote List</button>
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
${buildQuoteListDrawer()}
${buildFooter()}
${buildMascot("", "Need exact sizes or bulk availability? Tap WhatsApp Enquiry to reach our Grant Street counter.")}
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
  title: "About Us | Grand Hardware — Aluminium Supplier Kolkata",
  description: "Grand Hardware on Grant Street, Kolkata — authorised ALOM Extrusions dealer supplying aluminium sections, profiles and hardware fittings since 1990.",
  canonical: `${SITE_URL}/about.html`,
  schema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        name: "About Grand Hardware",
        url: `${SITE_URL}/about.html`,
        mainEntity: { "@type": "HardwareStore", name: "Grand Hardware", url: `${SITE_URL}/` }
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "About Us", item: `${SITE_URL}/about.html` }
        ]
      }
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
          <p class="eyebrow">Who We Are</p>
          <h2>Aluminium and hardware made easier to source.</h2>
          <p>From sliding window and door profiles to channels, angles, square tubes and matching hardware fittings, Grand Hardware brings essential materials together in one established storefront.</p>
          <p>As an authorised dealer of <strong>ALOM Extrusions Limited</strong>, we assist both single-requirement retail buyers and bulk fabrication lists.</p>
          <ul class="feature-list">
            <li><span class="feature-check" aria-hidden="true">&#10003;</span><div><strong>Architectural Aluminium Sections</strong><span>Everyday and structural extrusions for doors, windows and partitions.</span></div></li>
            <li><span class="feature-check" aria-hidden="true">&#10003;</span><div><strong>Hardware &amp; Kitchen Fittings</strong><span>Rollers, handles, hinges, stays and cabinet shutter accessories.</span></div></li>
            <li><span class="feature-check" aria-hidden="true">&#10003;</span><div><strong>Application &amp; Quantity Guidance</strong><span>Direct help from our Kolkata desk before you place an order.</span></div></li>
          </ul>
          <div class="hero-actions" style="margin-top:8px">
            <a class="btn btn-primary" href="products.html">Browse Products &rarr;</a>
            <a class="btn btn-outline" href="contact.html#inquiry">Contact Our Desk</a>
          </div>
        </article>
        <div class="story-photos">
          <figure class="story-photo-main">
            <img src="assets/images/grand-hardware-shopfront-kolkata.webp" width="1200" height="900" alt="Grand Hardware shopfront at 37 Grant Street, Kolkata — Authorised ALOM Extrusions dealer" loading="lazy" decoding="async">
            <figcaption>37 Grant Street, Near Elite Cinema, Kolkata</figcaption>
          </figure>
          <figure class="story-photo-main">
            <img src="assets/images/products/office-glass-partition.webp" width="900" height="676" alt="Architectural anodized aluminium glass office partition system" loading="lazy" decoding="async">
            <figcaption>Architectural Partition &amp; Glazing Applications</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section class="highlights-section" aria-label="Business highlights">
      <div class="container">
        <div class="highlights-head">
          <div>
            <p class="eyebrow">At a Glance</p>
            <h2>Built on range, trust &amp; reach.</h2>
          </div>
          <p>Core strengths carried forward from Grand Hardware&rsquo;s established Grant Street trade counter.</p>
        </div>
        <div class="highlights-grid">
          <article class="highlight-card highlight-card--light">
            <div class="highlight-top">
              <span class="highlight-icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
              </span>
              <span class="highlight-index" aria-hidden="true">01</span>
            </div>
            <strong class="highlight-value">500+</strong>
            <span class="highlight-label">Products in Range</span>
            <p class="highlight-desc">Aluminium sections, window &amp; door profiles, channels, angles and matching hardware fittings.</p>
          </article>

          <article class="highlight-card highlight-card--charcoal">
            <div class="highlight-top">
              <span class="highlight-icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="m9 16 2 2 4-4"/></svg>
              </span>
              <span class="highlight-index" aria-hidden="true">02</span>
            </div>
            <strong class="highlight-value">Since 1990</strong>
            <span class="highlight-label">Serving Kolkata</span>
            <p class="highlight-desc">Established at 37 Grant Street, Dharmatala &mdash; authorised dealer of ALOM Extrusions Limited.</p>
          </article>

          <article class="highlight-card highlight-card--silver">
            <div class="highlight-top">
              <span class="highlight-icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>
              </span>
              <span class="highlight-index" aria-hidden="true">03</span>
            </div>
            <strong class="highlight-value">Pan-India</strong>
            <span class="highlight-label">Delivery Support</span>
            <p class="highlight-desc">Retail and bulk wholesale dispatch assistance across Kolkata, West Bengal and India.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section section--dark">
${buildContactPanel()}
    </section>
  </main>
${buildFooter()}
${buildMascot("", "Established in Kolkata since 1990. Visit us at 37 Grant Street or explore our full Products catalog.")}
  <script src="script.js"></script>
</body>
</html>
`;
writeFile("about.html", aboutHtml);

// --------------------------------------------------------------------------
// 5. REVIEWS.HTML — Official Google Reviews Link (Zero Fake Reviews)
// --------------------------------------------------------------------------
const reviewsHtml = `<!doctype html>
<html lang="en">
${buildHead({
  title: "Google Reviews | Grand Hardware Kolkata",
  description: "Read genuine 5-star customer reviews of Grand Hardware at 37 Grant Street, Chandni Chowk, Kolkata directly from our official Google Business listing.",
  canonical: `${SITE_URL}/reviews.html`,
  schema: {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Google Reviews", item: `${SITE_URL}/reviews.html` }
    ]
  }
})}
<body>
${buildHeader("reviews")}
  <main id="main-content">
    <section class="page-hero">
      <div class="container">
        <p class="eyebrow eyebrow--light">Authentic Feedback</p>
        <h1>Read Our Google Reviews</h1>
        <p>Verified customer feedback from homeowners, fabricators and local buyers visiting Grand Hardware near Chandni Chowk and Grant Street, Kolkata.</p>
      </div>
    </section>

    <section class="section section--alt">
      <div class="container">
${buildGoogleReviewsCard("Verified Reviews on Google")}
      </div>
    </section>

    <section class="section section--dark">
${buildContactPanel()}
    </section>
  </main>
${buildFooter()}
${buildMascot("", "Tap View Google Reviews to check genuine feedback directly on our official Google listing.")}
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
  description: "Visit Grand Hardware at 37 Grant Street, Dharmatala, Kolkata 700013 or call/WhatsApp +91 82405 22314 for aluminium profiles and wholesale quotes.",
  canonical: `${SITE_URL}/contact.html`,
  schema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        name: "Contact Grand Hardware",
        url: `${SITE_URL}/contact.html`
      },
      localBusinessSchema,
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Contact", item: `${SITE_URL}/contact.html` }
        ]
      },
      buildFaqSchema()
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
        <div>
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
${buildFaqSection("Quick Answers", "Helpful info before you visit or enquire")}
  </main>
${buildFooter()}
${buildMascot("", "Fill out the quote form for instant WhatsApp or email formatting — we're happy to help with quantities.")}
  <script src="script.js"></script>
</body>
</html>
`;
writeFile("contact.html", contactHtml);

// --------------------------------------------------------------------------
// 7. 404.HTML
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
${buildMascot("", "Let's get you back on track — jump to Home or Products from here.")}
  <script src="script.js"></script>
</body>
</html>
`;
writeFile("404.html", notFoundHtml);

// --------------------------------------------------------------------------
// 8. KOLKATA-ALUMINIUM-GUIDE.HTML — Local SEO Buying & Selection Guide
// --------------------------------------------------------------------------
const guideSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Aluminium Profiles & Hardware Buying Guide for Kolkata",
      description: "Practical guide to choosing sliding window aluminium sections, partition profiles, finishes and fittings in Grant Street & Chandni Chowk, Kolkata.",
      datePublished: "2026-12-25",
      dateModified: LASTMOD,
      mainEntityOfPage: `${SITE_URL}/kolkata-aluminium-guide.html`,
      image: OG_IMAGE,
      author: { "@type": "Organization", name: "Grand Hardware", url: `${SITE_URL}/` },
      publisher: {
        "@type": "Organization",
        name: "Grand Hardware",
        url: `${SITE_URL}/`,
        logo: { "@type": "ImageObject", url: `${SITE_URL}/assets/icons/icon-512.png` }
      }
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Kolkata Aluminium Guide", item: `${SITE_URL}/kolkata-aluminium-guide.html` }
      ]
    },
    buildFaqSchema()
  ]
};

const guideHtml = `<!doctype html>
<html lang="en">
${buildHead({
  title: "Kolkata Aluminium Buying Guide | Grand Hardware",
  description: "Practical guide to choosing aluminium sections, sliding tracks, finishes and hardware fittings at Grant Street and Chandni Chowk, Kolkata.",
  canonical: `${SITE_URL}/kolkata-aluminium-guide.html`,
  ogType: "article",
  schema: guideSchema
})}
<body>
${buildHeader("")}
  <main id="main-content">
    <section class="page-hero">
      <div class="container">
        <p class="eyebrow eyebrow--light">Local Buyer&rsquo;s Guide &middot; Kolkata</p>
        <h1>Choosing Aluminium Profiles &amp; Hardware in Kolkata</h1>
        <p>A straightforward reference for homeowners, fabricators and contractors sourcing architectural aluminium sections near Grant Street, Dharmatala and Chandni Chowk.</p>
      </div>
    </section>

    <section class="section">
      <div class="container guide-layout">
        <article class="guide-article">
          <section id="sliding-sections">
            <p class="eyebrow">01 &middot; Sliding Windows &amp; Doors</p>
            <h2>Core aluminium sections used in sliding frames</h2>
            <p>A standard sliding window or balcony door relies on matched extrusions working together with rollers and gaskets. Ordering mismatched rails or stiles leads to rattling panels and premature wheel wear.</p>
            <div class="guide-table-wrap">
              <table class="guide-table">
                <thead>
                  <tr>
                    <th>Profile</th>
                    <th>Role in Assembly</th>
                    <th>Catalog Link</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Top Section</strong></td>
                    <td>Upper guide rail retaining the sliding sash aligned along the header.</td>
                    <td><a href="products/top-section.html">View Top Section &rarr;</a></td>
                  </tr>
                  <tr>
                    <td><strong>Bottom Section</strong></td>
                    <td>Load-bearing lower track with internal groove for roller wheels.</td>
                    <td><a href="products/bottom-section.html">View Bottom Section &rarr;</a></td>
                  </tr>
                  <tr>
                    <td><strong>Runner Section</strong></td>
                    <td>Dual-channel guide supporting multi-panel doors, partitions and wardrobes.</td>
                    <td><a href="products/runner.html">View Runner &rarr;</a></td>
                  </tr>
                  <tr>
                    <td><strong>Inter Lock Section</strong></td>
                    <td>Vertical meeting stile engaging panels for dust, wind and rain sealing.</td>
                    <td><a href="products/inter-lock.html">View Inter Lock &rarr;</a></td>
                  </tr>
                  <tr>
                    <td><strong>EURO Section</strong></td>
                    <td>Euro-groove casement framing supporting multi-point locks and sealing.</td>
                    <td><a href="products/euro-section.html">View EURO Section &rarr;</a></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>Pair track extrusions with matching rollers, locks and friction stays from our <a href="products/hardware-fittings.html">Aluminium Hardware Fittings</a> range, or explore complete <a href="products/sliding-profiles.html">2-track and 3-track sliding profiles</a>.</p>
          </section>

          <section id="structural-profiles">
            <p class="eyebrow">02 &middot; Partitions &amp; Fabrication</p>
            <h2>Structural sections for offices, cabins and shops</h2>
            <p>Commercial interiors, office cabins and fabrication workshops across Kolkata typically rely on rigid framing extrusions that hold glass panes or composite panels cleanly:</p>
            <ul>
              <li><a href="products/muslim.html">Muslim Section</a> &mdash; widely used across India for glass office partitions, door mullions and ACP framing.</li>
              <li><a href="products/a-section.html">A Section</a> &mdash; mullion joint and framing reinforcement profile for clean glazing lines.</li>
              <li><a href="products/square-tube.html">Aluminium Square Tube</a> &mdash; hollow box section for uprights, racks, workbenches and partition grids.</li>
              <li><a href="products/angle.html">Aluminium Angle Section</a> &mdash; 90-degree L-profile for corner brackets, edging and structural support.</li>
              <li><a href="products/aluminium-channels.html">Aluminium Channels</a> &amp; <a href="products/t-clip.html">T-Clip Section</a> &mdash; edge capping, glass retention and trim work.</li>
            </ul>
            <p>For modular home interiors, explore dark anodized glass cabinet shutters and profile handles under <a href="products/kitchen-fittings.html">Kitchen Storage Fittings</a>.</p>
          </section>

          <section id="finishes">
            <p class="eyebrow">03 &middot; Surface Finishes</p>
            <h2>Comparing mill, anodized and powder-coated finishes</h2>
            <p>Kolkata&rsquo;s monsoon humidity makes surface finish an important practical decision for exterior windows and balcony doors. Always confirm finish availability with our Grant Street counter before finalising your order:</p>
            <ul>
              <li><strong>Mill Finish:</strong> Natural extruded aluminium surface without coating &mdash; commonly used inside concealed framing or industrial builds before secondary coating.</li>
              <li><strong>Anodized Finish:</strong> Electrochemical metallic finish that resists everyday surface oxidation while keeping a clean architectural sheen.</li>
              <li><strong>Powder-Coated Finish:</strong> Baked colour coating offering broad design flexibility for modern residential exteriors and dark window frames.</li>
            </ul>
          </section>

          <section id="grant-street-market">
            <p class="eyebrow">04 &middot; Sourcing in Kolkata</p>
            <h2>How to prepare your enquiry for a faster quote</h2>
            <p>Before visiting <strong>37 Grant Street</strong> (near Elite Cinema, opposite Hotel Heera, beside the Chandni Chowk market in Dharmatala), preparing a quick list helps our team check stock and matching hardware right away:</p>
            <ul>
              <li>Note each <strong>profile name or photo</strong> (or add items directly using our <a href="products.html">Products Catalog Quote List</a>).</li>
              <li>Share approximate <strong>opening sizes, required lengths or quantities</strong>.</li>
              <li>Mention whether the project is a <strong>single home replacement</strong> or a <strong>bulk/wholesale order</strong>.</li>
              <li>Include your preferred <strong>finish</strong> and delivery city (we support Kolkata, West Bengal and Pan-India dispatch).</li>
            </ul>
            <p>As an authorised dealer of <strong>ALOM Extrusions Limited</strong> serving Kolkata since 1990, Grand Hardware confirms live pricing, wall thicknesses and stock directly via <a href="https://wa.me/${SITE_CONFIG.whatsappNumber}" target="_blank" rel="noopener noreferrer">WhatsApp</a> or phone (<a href="tel:${SITE_CONFIG.phoneRaw}">${SITE_CONFIG.phoneDisplay}</a>).</p>
          </section>
        </article>

        <aside class="guide-sidebar">
          <nav class="guide-toc" aria-label="Guide contents">
            <h3>In This Guide</h3>
            <ul>
              <li><a href="#sliding-sections">01 &middot; Sliding Window Sections</a></li>
              <li><a href="#structural-profiles">02 &middot; Partitions &amp; Structural</a></li>
              <li><a href="#finishes">03 &middot; Surface Finishes</a></li>
              <li><a href="#grant-street-market">04 &middot; Preparing Your Enquiry</a></li>
              <li><a href="#faq">05 &middot; Buyer FAQs</a></li>
            </ul>
          </nav>
          <div class="guide-callout">
            <h3>Have a cutting list ready?</h3>
            <p>Send your measurements or selected items directly to our Grant Street desk for quick stock confirmation.</p>
            <a class="btn btn-primary btn-block" href="products.html">Build Quote List &rarr;</a>
            <a class="btn btn-whatsapp btn-block" style="margin-top:10px" href="https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent("Hello Grand Hardware, I have a question about choosing the right aluminium sections.")}" target="_blank" rel="noopener noreferrer">
              <img class="icon" src="assets/icons/whatsapp.svg" width="18" height="18" alt="">WhatsApp Desk
            </a>
          </div>
        </aside>
      </div>
    </section>

${buildFaqSection("Common Questions", "Kolkata aluminium & wholesale FAQs")}
    <section class="section section--dark" id="contact">
${buildContactPanel()}
    </section>
  </main>
${buildFooter()}
${buildMascot("", "Use this guide to compare profiles, then tap Products to add everything you need to one Quote List.")}
  <script src="script.js"></script>
</body>
</html>
`;
writeFile("kolkata-aluminium-guide.html", guideHtml);

// --------------------------------------------------------------------------
// 9. ROBOTS.TXT & SITEMAP.XML
// --------------------------------------------------------------------------
writeFile(
  "robots.txt",
  `User-agent: *
Allow: /
Disallow: /scripts/

Sitemap: ${SITE_URL}/sitemap.xml
`
);

const sitemapUrls = [
  {
    loc: `${SITE_URL}/`,
    priority: "1.0",
    changefreq: "weekly",
    images: [
      { loc: `${SITE_URL}/assets/images/editorial-architectural-facade.webp`, title: "Architectural aluminium sliding window facade" },
      { loc: `${SITE_URL}/assets/images/grand-hardware-shopfront-kolkata.webp`, title: "Grand Hardware storefront at 37 Grant Street Kolkata" },
      { loc: `${SITE_URL}/assets/images/grand-hardware-aluminium-stock.webp`, title: "Grand Hardware stacked aluminium profiles stock" }
    ]
  },
  { loc: `${SITE_URL}/products.html`, priority: "0.9", changefreq: "weekly", images: [] },
  {
    loc: `${SITE_URL}/about.html`,
    priority: "0.7",
    changefreq: "monthly",
    images: [
      { loc: `${SITE_URL}/assets/images/grand-hardware-shopfront-kolkata.webp`, title: "Grand Hardware ALOM authorised dealer storefront" }
    ]
  },
  { loc: `${SITE_URL}/reviews.html`, priority: "0.7", changefreq: "monthly", images: [] },
  {
    loc: `${SITE_URL}/kolkata-aluminium-guide.html`,
    priority: "0.8",
    changefreq: "monthly",
    images: [
      { loc: `${SITE_URL}/assets/images/products/aluminium-track-profiles.webp`, title: "Sliding window aluminium track profiles guide" }
    ]
  },
  { loc: `${SITE_URL}/contact.html`, priority: "0.8", changefreq: "monthly", images: [] },
  ...PRODUCTS_DATA.map((p) => ({
    loc: `${SITE_URL}/products/${p.slug}.html`,
    priority: "0.8",
    changefreq: "monthly",
    images: [{ loc: `${SITE_URL}/${p.image}`, title: p.name }]
  }))
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${sitemapUrls
  .map((u) => {
    const imgs = (u.images || [])
      .map(
        (img) => `    <image:image>
      <image:loc>${esc(img.loc)}</image:loc>
      <image:title>${esc(img.title)}</image:title>
    </image:image>`
      )
      .join("\n");
    return `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${LASTMOD}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>${imgs ? "\n" + imgs : ""}
  </url>`;
  })
  .join("\n")}
</urlset>
`;
writeFile("sitemap.xml", sitemapXml);

console.log(`Generated ${sitemapUrls.length + 2} HTML/SEO files successfully.`);
